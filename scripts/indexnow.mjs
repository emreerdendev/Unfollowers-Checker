// Tell Bing, Yandex, Seznam, Naver and the other IndexNow engines which pages
// changed, so they recrawl them in minutes instead of days. Google doesn't
// use IndexNow (it reads the sitemap). The key is public by design: it's the
// file public/<key>.txt, which proves the site sent the request.
//
//   node scripts/indexnow.mjs            pages whose sitemap date is within 2 days
//   node scripts/indexnow.mjs --days 7
//   node scripts/indexnow.mjs --all      every page in the sitemap
//   node scripts/indexnow.mjs --soft     never fail (for a deploy command)
//
// Reads the live sitemap, so run it after the deploy is live.
import { readdir, readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const SITE = 'https://unfollowerschecker.com'
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const args = process.argv.slice(2)
const soft = args.includes('--soft')
const all = args.includes('--all')
const daysArg = args.indexOf('--days')
const days = daysArg >= 0 ? Number(args[daysArg + 1]) : 2

const fail = (message) => {
  console.error(`indexnow: ${message}`)
  process.exitCode = soft ? 0 : 1
}

try {
  const publicDir = resolve(import.meta.dirname, '../public')
  const keyFile = (await readdir(publicDir)).find((name) =>
    /^[a-f0-9]{32}\.txt$/.test(name),
  )
  if (!keyFile) throw new Error('no key file (public/<32 hex>.txt)')
  const key = (await readFile(join(publicDir, keyFile), 'utf8')).trim()

  const locs = (xml) =>
    [
      ...xml.matchAll(
        /<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g,
      ),
    ].map(([, loc, lastmod]) => ({ loc, lastmod }))
  const index = await fetch(`${SITE}/sitemap.xml`).then((r) => r.text())
  const sitemaps = [...index.matchAll(/<sitemap>\s*<loc>([^<]+)<\/loc>/g)].map(
    (m) => m[1],
  )
  const pages = (
    await Promise.all(
      sitemaps.map(async (url) => locs(await fetch(url).then((r) => r.text()))),
    )
  ).flat()

  const since = new Date(Date.now() - days * 86_400_000)
    .toISOString()
    .slice(0, 10)
  const urlList = pages
    .filter(({ lastmod }) => all || lastmod >= since)
    .map(({ loc }) => loc)
  if (!urlList.length) {
    console.log(
      `indexnow: nothing changed since ${since} (${pages.length} pages in the sitemap)`,
    )
  } else {
    // The key file must be live before engines can verify the request.
    const live = await fetch(`${SITE}/${keyFile}`).then((r) =>
      r.ok ? r.text() : '',
    )
    if (live.trim() !== key)
      throw new Error(`${SITE}/${keyFile} isn't live yet`)

    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: new URL(SITE).host,
        key,
        keyLocation: `${SITE}/${keyFile}`,
        urlList,
      }),
    })
    // 200 = received, 202 = received, key check pending.
    if (response.status === 200 || response.status === 202)
      console.log(
        `indexnow: sent ${urlList.length} URL(s), status ${response.status}`,
      )
    else fail(`status ${response.status} ${await response.text()}`)
  }
} catch (error) {
  fail(error.message)
}
