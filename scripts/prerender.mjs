// Post-build step: render every public page (home, platforms, FAQ, guides,
// changelog × languages) to static HTML in dist/client, plus 404.html, a
// share image per page, sitemaps and cache headers. Crawlers that don't run
// JavaScript (and most AI crawlers don't) then see real content and per-page
// <head> tags; in the browser React replaces the static markup on mount.
//
// Files are written as /instagram → instagram.html, /tr/instagram →
// tr/instagram.html, which Cloudflare's asset handling serves at the
// extensionless URL. Unknown paths get 404.html with a 404 status
// (assets.not_found_handling = "404-page" in wrangler.jsonc).
import {
  appendFile,
  mkdir,
  readFile,
  readdir,
  writeFile,
} from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { generateOgImages } from './og-images.mjs'

const root = resolve(import.meta.dirname, '..')
const clientDir = join(root, 'dist/client')
const ssrDir = join(root, 'node_modules/.cache/prerender')
const SITE_URL = 'https://unfollowerschecker.com'

// 1. Bundle the render entry for Node, without the Cloudflare/Tailwind plugins.
await build({
  configFile: false,
  root,
  logLevel: 'warn',
  plugins: [react()],
  build: {
    ssr: 'src/seo/render.tsx',
    outDir: ssrDir,
    emptyOutDir: true,
  },
})
const { renderAll } = await import(
  pathToFileURL(join(ssrDir, 'render.js')).href
)

// 2. Fill the built index.html template for each page.
const template = await readFile(join(clientDir, 'index.html'), 'utf8')

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const escapeText = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;')

const setTag = (html, pattern, replacement) => {
  if (!pattern.test(html))
    throw new Error(`prerender: tag not found: ${pattern}`)
  return html.replace(pattern, replacement)
}

const fill = ({ markup, meta }) => {
  const title = escapeText(meta.title)
  const description = escapeAttr(meta.description)
  let html = template
  html = setTag(html, /<html lang="[^"]*">/, `<html lang="${meta.lang}">`)
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`)
  html = setTag(
    html,
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${description}" />`,
  )
  html = setTag(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${meta.url}" />`,
  )
  for (const [attr, name, value] of [
    ['property', 'og:url', meta.url],
    ['property', 'og:title', meta.title],
    ['property', 'og:description', meta.description],
    ['property', 'og:image', meta.image],
    ['property', 'og:image:alt', meta.heading],
    ['name', 'twitter:title', meta.title],
    ['name', 'twitter:description', meta.description],
    ['name', 'twitter:image', meta.image],
  ]) {
    html = setTag(
      html,
      new RegExp(`<meta ${attr}="${name}" content="[^"]*" />`),
      `<meta ${attr}="${name}" content="${escapeAttr(value)}" />`,
    )
  }

  const head = [
    ...(meta.robots ? [`<meta name="robots" content="${meta.robots}" />`] : []),
    ...meta.alternates.map(
      ({ hreflang, href }) =>
        `<link rel="alternate" hreflang="${hreflang}" href="${href}" />`,
    ),
    ...meta.jsonLd.map(
      (data) =>
        `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
    ),
  ]
    .map((line) => `    ${line}`)
    .join('\n')
  html = setTag(html, /\s*<\/head>/, `\n${head}\n  </head>`)
  html = setTag(
    html,
    /<div id="root"><\/div>/,
    `<div id="root">${markup}</div>`,
  )
  return html
}

const fileFor = (path) =>
  path === '/' ? 'index.html' : `${path.slice(1)}.html`

const pages = await renderAll()

// Search results cut descriptions at about 155–160 characters; fail the build
// rather than ship one that ends mid-sentence.
const MAX_DESCRIPTION = 160
const tooLong = pages.filter(
  ({ meta }) => meta.description.length > MAX_DESCRIPTION,
)
if (tooLong.length)
  throw new Error(
    `prerender: descriptions over ${MAX_DESCRIPTION} characters:\n${tooLong
      .map(({ path, meta }) => `  ${path} (${meta.description.length})`)
      .join('\n')}`,
  )

// A share image per page, drawn first so each page can link to its image
// with a content hash (/og/<key>.png?v=<hash>), in og:image, twitter:image
// and the JSON-LD.
const versions = await generateOgImages(pages, clientDir, join(root, 'public'))
for (const { meta } of pages) {
  const version = versions.get(new URL(meta.image).pathname)
  if (!version) continue
  const image = `${meta.image}?v=${version}`
  meta.jsonLd = JSON.parse(
    JSON.stringify(meta.jsonLd).replaceAll(`"${meta.image}"`, `"${image}"`),
  )
  meta.image = image
}

for (const page of pages) {
  const file = join(clientDir, fileFor(page.path))
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, fill(page))
}

// 3. Sitemaps, one per template (platform tools, guides, other pages) so
// Search Console shows indexing per template, under a sitemap index at
// /sitemap.xml. Each URL has its hreflang alternates and the page's content
// date (a build date would change on every deploy, so search engines would
// ignore it).
const SITEMAPS = [
  { name: 'platforms', kinds: ['platform'] },
  { name: 'guides', kinds: ['guide'] },
  { name: 'pages', kinds: ['home', 'faq', 'about', 'guides', 'changelog'] },
]
const indexable = pages.filter(({ indexable }) => indexable)
const unsorted = indexable.filter(
  ({ kind }) => !SITEMAPS.some(({ kinds }) => kinds.includes(kind)),
)
if (unsorted.length)
  throw new Error(
    `prerender: pages missing from every sitemap: ${unsorted.map(({ path }) => path).join(', ')}`,
  )

const urlEntry = ({ meta }) => {
  const alternates = meta.alternates
    .map(
      ({ hreflang, href }) =>
        `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`,
    )
    .join('\n')
  return `  <url>\n    <loc>${meta.url}</loc>\n    <lastmod>${meta.lastmod}</lastmod>\n${alternates}\n  </url>`
}

const sitemapEntries = []
for (const { name, kinds } of SITEMAPS) {
  const group = indexable.filter(({ kind }) => kinds.includes(kind))
  const file = `sitemap-${name}.xml`
  await writeFile(
    join(clientDir, file),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${group.map(urlEntry).join('\n')}\n</urlset>\n`,
  )
  const lastmod = group
    .map(({ meta }) => meta.lastmod)
    .sort()
    .at(-1)
  sitemapEntries.push(
    `  <sitemap>\n    <loc>${SITE_URL}/${file}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`,
  )
}
await writeFile(
  join(clientDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.join('\n')}\n</sitemapindex>\n`,
)

// 4. Cache the built assets for good: their names carry a content hash. One
// rule per file rather than /assets/*, which would also match a missing file
// and have browsers keep its 404 for a year.
const assets = await readdir(join(clientDir, 'assets'))
await appendFile(
  join(clientDir, '_headers'),
  assets
    .map(
      (name) =>
        `\n/assets/${name}\n  Cache-Control: public, max-age=31536000, immutable\n`,
    )
    .join(''),
)

console.log(
  `prerender: ${pages.length} pages (incl. 404) + ${versions.size} share images + sitemap.xml with ${SITEMAPS.length} sitemaps (${SITE_URL})`,
)
