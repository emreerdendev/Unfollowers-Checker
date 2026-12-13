// Monthly crawl audit: fetch every URL in the sitemaps once, as a crawler
// that doesn't run JavaScript would, and report what search engines would
// trip over. Run it against the live site (default) or a local preview:
//
//   pnpm audit:site
//   pnpm audit:site http://localhost:4173
//
// Checks: status code, self-canonical, noindex, one <h1>, title and
// description length and duplicates, HTML size, response time, internal links
// that redirect or break, #anchor targets, orphan pages and click depth from
// the home page, a made-up URL returning 404, and outside links that no
// longer resolve (link rot). Exits with 1 when it finds an error.
const SITE_URL = 'https://unfollowerschecker.com'
const base = (process.argv[2] ?? SITE_URL).replace(/\/$/, '')

const LIMITS = {
  // Bing Webmaster flags titles from about this length (it measures width).
  title: 60,
  description: 160,
  descriptionMin: 70,
  htmlBytes: 512 * 1024,
  responseMs: 1500,
  depth: 3,
}
// Sites that answer automated requests with 400/403/429/999 even when the
// page is fine; those results are listed as "check by hand", not as broken.
const BLOCKED_STATUSES = new Set([400, 401, 403, 429, 999])
const HEADERS = { 'user-agent': 'Mozilla/5.0 (compatible; site-audit)' }

const errors = []
const warnings = []
const manual = []
const error = (message) => errors.push(message)
const warn = (message) => warnings.push(message)

/** Production URL → the URL to fetch (the same one, or on the preview). */
const toFetch = (url) => url.replace(SITE_URL, base)

const timedFetch = async (url, options = {}) => {
  const start = performance.now()
  const response = await fetch(url, {
    headers: HEADERS,
    signal: AbortSignal.timeout(15_000),
    ...options,
  })
  const body = options.method === 'HEAD' ? '' : await response.text()
  return { response, body, ms: Math.round(performance.now() - start) }
}

/** Run `task` over `items`, `limit` at a time. */
const pool = async (items, limit, task) => {
  const results = new Array(items.length)
  let next = 0
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const index = next++
        results[index] = await task(items[index])
      }
    }),
  )
  return results
}

const decode = (value) =>
  value
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')

const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

// 1. Every URL from the sitemap index and its sitemaps, each exactly once.
const { body: indexXml, response: indexResponse } = await timedFetch(
  `${base}/sitemap.xml`,
)
if (!indexResponse.ok) {
  console.error(`sitemap.xml: ${indexResponse.status}`)
  process.exit(1)
}
const sitemapUrls = indexXml.includes('<sitemapindex')
  ? locs(indexXml)
  : [`${SITE_URL}/sitemap.xml`]
const urls = []
for (const sitemap of sitemapUrls) {
  const { body, response } = await timedFetch(toFetch(sitemap))
  if (!response.ok) error(`${sitemap}: ${response.status}`)
  urls.push(...(sitemap.endsWith('/sitemap.xml') ? locs(indexXml) : locs(body)))
}
const seen = new Set()
for (const url of urls) {
  if (seen.has(url)) error(`${url}: listed in more than one sitemap entry`)
  seen.add(url)
}

// 2. Fetch each page once and read what a crawler would.
const pages = await pool([...seen], 6, async (url) => {
  const { response, body, ms } = await timedFetch(toFetch(url), {
    redirect: 'manual',
  })
  return { url, status: response.status, html: body, ms }
})

const pick = (html, pattern) => decode(html.match(pattern)?.[1] ?? '')
const byTitle = new Map()
const byDescription = new Map()
const linksFrom = new Map() // page → internal links (path without #, ?)
const anchorTargets = [] // [from page, target page, #id]
const internalTargets = new Set()
const external = new Map() // outside URL → first page linking to it
const ids = new Map()

const pathOf = (url) => new URL(url).pathname
/** "/tr/faq" → "tr", "/faq" → "en": the same title in two languages is fine. */
const langOf = (path) => path.match(/^\/(tr|de|fr|es)(\/|$)/)?.[1] ?? 'en'

for (const { url, status, html, ms } of pages) {
  const path = pathOf(url)
  if (status !== 200) {
    error(`${path}: status ${status}`)
    continue
  }
  const canonical = pick(html, /<link rel="canonical" href="([^"]*)"/)
  if (canonical !== url)
    error(`${path}: canonical is ${canonical || 'missing'}`)
  if (/<meta name="robots" content="[^"]*noindex/.test(html))
    error(`${path}: noindex, yet in the sitemap`)
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length
  if (h1s !== 1) error(`${path}: ${h1s} <h1> elements`)

  const title = pick(html, /<title>([^<]*)<\/title>/)
  const description = pick(html, /<meta name="description" content="([^"]*)"/)
  if (!title) error(`${path}: no title`)
  else if (title.length > LIMITS.title)
    warn(`${path}: title ${title.length} characters (> ${LIMITS.title})`)
  if (!description) error(`${path}: no description`)
  else if (description.length > LIMITS.description)
    error(`${path}: description ${description.length} characters`)
  else if (description.length < LIMITS.descriptionMin)
    warn(`${path}: description only ${description.length} characters`)
  const titleKey = `${langOf(path)} ${title}`
  const descriptionKey = `${langOf(path)} ${description}`
  byTitle.set(titleKey, [...(byTitle.get(titleKey) ?? []), path])
  byDescription.set(descriptionKey, [
    ...(byDescription.get(descriptionKey) ?? []),
    path,
  ])

  const bytes = Buffer.byteLength(html)
  if (bytes > LIMITS.htmlBytes)
    warn(`${path}: HTML is ${Math.round(bytes / 1024)} KB`)
  if (ms > LIMITS.responseMs) warn(`${path}: answered in ${ms} ms`)

  // Text hygiene: broken encoding, unfilled placeholders, leftovers. Code
  // samples and scripts are skipped (braces are normal there).
  const text = html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<(pre|code)[\s\S]*?<\/\1>/g, '')
  // (TODO only in capitals: "todo" is a Spanish word.)
  const junk =
    text.match(
      /Ã[\x80-\xBF]|Ä[\x80-\xBF]|\uFFFD|\{\{|\{[a-zA-Z_]+\}|lorem ipsum|localhost|\*\*\w/i,
    ) ?? text.match(/\b(TODO|FIXME)\b/)
  if (junk) error(`${path}: suspicious text "${junk[0]}"`)

  ids.set(path, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])))

  const links = new Set()
  for (const [, raw] of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
    const href = decode(raw)
    if (/^(mailto|tel|javascript):/.test(href)) continue
    const target = new URL(href, url)
    if (target.origin === SITE_URL) {
      const targetPath = target.pathname
      if (target.hash)
        anchorTargets.push([path, targetPath, target.hash.slice(1)])
      if (targetPath === path && !target.search) continue
      links.add(targetPath)
      internalTargets.add(targetPath + target.search)
    } else if (/^https?:$/.test(target.protocol)) {
      target.hash = ''
      if (!external.has(target.href)) external.set(target.href, path)
    }
  }
  linksFrom.set(path, links)
}

for (const [title, paths] of byTitle)
  if (paths.length > 1)
    error(`same title on ${paths.join(', ')}: "${title.slice(3)}"`)
for (const [, paths] of byDescription)
  if (paths.length > 1) error(`same description on ${paths.join(', ')}`)

// 3. Internal links outside the sitemap (assets, the 404 page, redirects).
const sitemapPaths = new Set([...seen].map(pathOf))
const offSitemap = [...internalTargets].filter(
  (target) => !sitemapPaths.has(target),
)
await pool(offSitemap, 6, async (target) => {
  const { response } = await timedFetch(`${base}${target}`, {
    method: 'HEAD',
    redirect: 'manual',
  })
  const from = [...linksFrom].find(([, links]) =>
    links.has(target.split('?')[0]),
  )?.[0]
  if (response.status >= 300 && response.status < 400)
    error(
      `link to ${target} (from ${from}) redirects to ${response.headers.get('location')}: link to the final URL`,
    )
  else if (!response.ok)
    error(`link to ${target} (from ${from}): ${response.status}`)
})

// 4. #anchors point at an element that exists.
for (const [from, target, id] of anchorTargets) {
  const targetIds = ids.get(target)
  if (targetIds && !targetIds.has(decodeURIComponent(id)))
    error(`${from}: link to ${target}#${id}, but no element has that id`)
}

// 5. Orphans and click depth (breadth-first from the home page).
const linkedTo = new Set([...linksFrom.values()].flatMap((links) => [...links]))
for (const path of sitemapPaths)
  if (path !== '/' && !linkedTo.has(path))
    error(`${path}: no internal link points to it (orphan)`)

const depth = new Map([['/', 0]])
const queue = ['/']
while (queue.length) {
  const path = queue.shift()
  for (const next of linksFrom.get(path) ?? [])
    if (sitemapPaths.has(next) && !depth.has(next)) {
      depth.set(next, depth.get(path) + 1)
      queue.push(next)
    }
}
for (const path of sitemapPaths) {
  if (!depth.has(path)) error(`${path}: not reachable from the home page`)
  else if (depth.get(path) > LIMITS.depth)
    warn(`${path}: ${depth.get(path)} clicks from the home page`)
}

// 6. A made-up URL must be a real 404, not a 200 "soft 404".
const madeUp = `/audit-${Date.now().toString(36)}`
const { response: missing } = await timedFetch(`${base}${madeUp}`, {
  redirect: 'manual',
})
if (missing.status !== 404)
  error(`${madeUp}: status ${missing.status}, expected 404`)

// 7. Outside links still resolve (link rot).
await pool([...external], 4, async ([url, from]) => {
  try {
    let { response } = await timedFetch(url, { method: 'HEAD' })
    // Some servers don't do HEAD; ask again with GET before judging.
    if (!response.ok) ({ response } = await timedFetch(url))
    if (response.ok) return
    if (BLOCKED_STATUSES.has(response.status))
      manual.push(`${url} (from ${from}): ${response.status}, open it by hand`)
    else error(`${url} (from ${from}): ${response.status}`)
  } catch (cause) {
    const code = cause.cause?.code ?? cause.name
    // A domain that no longer exists is rot; a refused or intercepted
    // connection (a network that blocks the site, say) needs a second look.
    if (code === 'ENOTFOUND') error(`${url} (from ${from}): domain not found`)
    else manual.push(`${url} (from ${from}): ${code}, open it by hand`)
  }
})

// Report.
const slowest = pages.reduce((a, b) => (b.ms > a.ms ? b : a))
console.log(
  `audit: ${pages.length} URLs from ${sitemapUrls.length} sitemap(s) on ${base}, ` +
    `${external.size} outside links, deepest page ${Math.max(...depth.values())} clicks, ` +
    `slowest ${pathOf(slowest.url)} ${slowest.ms} ms`,
)
const section = (title, lines) => {
  if (!lines.length) return
  console.log(`\n${title} (${lines.length})`)
  for (const line of lines.sort()) console.log(`  - ${line}`)
}
section('Errors', errors)
section('Warnings', warnings)
section('Check by hand (blocked or unreachable from here)', manual)
if (!errors.length) console.log('\nNo errors.')
process.exitCode = errors.length ? 1 : 0
