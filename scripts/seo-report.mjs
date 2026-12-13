// Search Console + Bing Webmaster + GA4 report, so the numbers don't have to
// be exported by hand. Reads the credentials from ~/.config/unfollowers-checker/
// (outside the repo, never committed):
//
//   *.json            a Google service account key; the account is added to
//                     the Search Console property as a (restricted) user and
//                     to the GA4 property as a Viewer
//   bing-api-key.txt  Bing Webmaster Tools → Settings → API access
//
//   pnpm seo:report            last 28 days + index status of every URL
//   pnpm seo:report --days 90
//   pnpm seo:report --only ga4   (or google, bing)
//
// Prints a summary and writes the raw data to seo-report.json in the same
// folder as the keys (it holds search queries, so it stays out of the repo).
import { createSign } from 'node:crypto'
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'

const SITE = 'https://unfollowerschecker.com'
const DOMAIN = 'unfollowerschecker.com'
const CONFIG_DIR = join(homedir(), '.config/unfollowers-checker')
const daysArg = process.argv.indexOf('--days')
const DAYS = daysArg > 0 ? Number(process.argv[daysArg + 1]) : 28

const report = { generated: new Date().toISOString(), days: DAYS }
const line = (text = '') => console.log(text)
const heading = (text) => line(`\n## ${text}`)
const table = (rows, columns) => {
  for (const row of rows)
    line(
      `  ${columns.map(([key, width]) => String(row[key]).padEnd(width)).join(' ')}`,
    )
}
const isoDay = (offset) =>
  new Date(Date.now() - offset * 86_400_000).toISOString().slice(0, 10)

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

// ---------------------------------------------------------------- Google --

/** OAuth access token for the service account (JWT bearer grant). */
const googleToken = async (key, scope) => {
  const now = Math.floor(Date.now() / 1000)
  const encode = (value) =>
    Buffer.from(JSON.stringify(value)).toString('base64url')
  const unsigned = `${encode({ alg: 'RS256', typ: 'JWT' })}.${encode({
    iss: key.client_email,
    scope,
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  })}`
  const signature = createSign('RSA-SHA256')
    .update(unsigned)
    .sign(key.private_key, 'base64url')
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${signature}`,
    }),
  })
  const body = await response.json()
  if (!response.ok)
    throw new Error(
      `Google sign-in failed: ${body.error_description ?? body.error}`,
    )
  return body.access_token
}

const googleApi = (token) => async (url, body) => {
  const response = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers: {
      authorization: `Bearer ${token}`,
      ...(body && { 'content-type': 'application/json' }),
    },
    body: body && JSON.stringify(body),
  })
  const data = await response.json()
  if (!response.ok)
    throw new Error(`${response.status} ${data.error?.message ?? ''}`.trim())
  return data
}

const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

const serviceAccount = async () => {
  const files = (await readdir(CONFIG_DIR)).filter(
    (name) => name.endsWith('.json') && name !== 'seo-report.json',
  )
  if (files.length !== 1)
    throw new Error(
      `expected one service account .json in ${CONFIG_DIR}, found ${files.length}`,
    )
  return JSON.parse(await readFile(join(CONFIG_DIR, files[0]), 'utf8'))
}

const google = async () => {
  const key = await serviceAccount()
  const api = googleApi(
    await googleToken(
      key,
      'https://www.googleapis.com/auth/webmasters.readonly',
    ),
  )
  const wm = 'https://www.googleapis.com/webmasters/v3'

  // The property: a domain property (sc-domain:) or the URL-prefix one.
  const { siteEntry = [] } = await api(`${wm}/sites`)
  const site =
    siteEntry.find(({ siteUrl }) => siteUrl === `sc-domain:${DOMAIN}`) ??
    siteEntry.find(({ siteUrl }) => siteUrl.startsWith(SITE))
  if (!site)
    throw new Error(
      `the service account can't see ${DOMAIN}; add ${key.client_email} under Search Console → Settings → Users and permissions`,
    )
  const siteUrl = encodeURIComponent(site.siteUrl)
  line(`# Google Search Console (${site.siteUrl}, ${site.permissionLevel})`)

  // Sitemaps.
  heading('Sitemaps')
  const { sitemap = [] } = await api(`${wm}/sites/${siteUrl}/sitemaps`)
  report.sitemaps = sitemap
  table(
    sitemap.map((s) => ({
      path: s.path.replace(SITE, ''),
      read: (s.lastDownloaded ?? 'not yet').slice(0, 10),
      status: s.isPending
        ? 'pending'
        : `${s.errors ?? 0} errors, ${s.warnings ?? 0} warnings`,
      urls: (s.contents ?? []).reduce(
        (n, c) => n + Number(c.submitted ?? 0),
        0,
      ),
    })),
    [
      ['path', 26],
      ['read', 11],
      ['status', 24],
      ['urls', 4],
    ],
  )

  // Search performance. GSC data lags ~2-3 days.
  const search = (body) =>
    api(`${wm}/sites/${siteUrl}/searchAnalytics/query`, {
      startDate: isoDay(DAYS + 2),
      endDate: isoDay(2),
      dataState: 'all',
      ...body,
    })
  const [totals, queries, pages, countries, longTail, pairs] =
    await Promise.all([
      search({}),
      search({ dimensions: ['query'], rowLimit: 25 }),
      search({ dimensions: ['page'], rowLimit: 25 }),
      search({ dimensions: ['country'], rowLimit: 8 }),
      search({
        dimensions: ['query'],
        rowLimit: 25,
        dimensionFilterGroups: [
          {
            filters: [
              {
                dimension: 'query',
                operator: 'includingRegex',
                expression: '^(\\S+\\s){4,}\\S+$',
              },
            ],
          },
        ],
      }),
      search({ dimensions: ['page', 'query'], rowLimit: 1000 }),
    ])
  report.search = { totals, queries, pages, countries, longTail, pairs }
  const fmt = (r) => ({
    key: r.keys?.[0]?.replace(SITE, '') ?? '',
    clicks: r.clicks,
    impressions: r.impressions,
    ctr: `${(r.ctr * 100).toFixed(1)}%`,
    position: r.position.toFixed(1),
  })
  const cols = (width) => [
    ['key', width],
    ['clicks', 6],
    ['impressions', 11],
    ['ctr', 6],
    ['position', 5],
  ]
  heading(`Search performance, ${isoDay(DAYS + 2)} → ${isoDay(2)}`)
  const total = totals.rows?.[0]
  line(
    total
      ? `  ${total.clicks} clicks, ${total.impressions} impressions, CTR ${(total.ctr * 100).toFixed(1)}%, average position ${total.position.toFixed(1)}`
      : '  no data yet',
  )
  heading('Top queries')
  table((queries.rows ?? []).map(fmt), cols(48))
  heading('Long queries (5+ words): content ideas')
  table((longTail.rows ?? []).map(fmt), cols(60))
  heading('Top pages')
  table((pages.rows ?? []).map(fmt), cols(48))
  heading('Countries')
  table((countries.rows ?? []).map(fmt), cols(6))
  // Seen but not clicked: the title/description doesn't match what was
  // searched, or the page ranks too low to be seen.
  heading('Seen, not clicked (page ← query)')
  table(
    (pairs.rows ?? [])
      .filter((r) => r.clicks === 0)
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 30)
      .map((r) => ({
        ...fmt(r),
        key: `${r.keys[0].replace(SITE, '')} ← ${r.keys[1]}`.slice(0, 90),
      })),
    cols(90),
  )

  // Query groups (checklist §8): branded vs not, questions, comparisons,
  // problems. GSC regexes are RE2; here the same patterns run on the rows.
  const INTENTS = [
    ['Branded', /unfollow(er)?s? ?check|unfollowerschecker|unfollowcheck/i],
    [
      'Questions',
      /^(how|what|why|who|can|is|does|como|cómo|quien|quién|wie|wer|warum|comment|qui|pourquoi) |(^|\s)(nasıl|nedir|neden|hangi)(\s|$)/i,
    ],
    [
      'Comparison',
      /(^|\s)(best|top|vs|versus|alternatives?|compare|review|sites?|apps?|beste|vergleich|meilleur|avis|mejor|alternatif|en iyi)(\s|$)/i,
    ],
    [
      'Free / price',
      /(^|\s)(free|price|gratis|gratuit|kostenlos|ücretsiz|bedava)(\s|$)/i,
    ],
    [
      'Problems',
      /(^|\s)(fix|error|not working|blocked|block|problem|fehler|erreur|bloqu\w*|hata|engel\w*)(\s|$)/i,
    ],
    ['Long (8+ words)', /^(\S+\s+){7,}\S+$/],
  ]
  const allQueries = await search({ dimensions: ['query'], rowLimit: 5000 })
  report.search.allQueries = allQueries
  heading('Query groups (a query can be in more than one)')
  const groupRows = INTENTS.map(([name, pattern]) => {
    const rows = (allQueries.rows ?? []).filter((r) => pattern.test(r.keys[0]))
    const sum = (field) => rows.reduce((n, r) => n + r[field], 0)
    const impressions = sum('impressions')
    return {
      key: name,
      clicks: sum('clicks'),
      impressions,
      ctr: impressions
        ? `${((sum('clicks') / impressions) * 100).toFixed(1)}%`
        : '-',
      position: impressions
        ? (
            rows.reduce((n, r) => n + r.position * r.impressions, 0) /
            impressions
          ).toFixed(1)
        : '-',
    }
  })
  const allRows = allQueries.rows ?? []
  const branded = INTENTS[0][1]
  const nonBrand = allRows.filter((r) => !branded.test(r.keys[0]))
  const nbImpr = nonBrand.reduce((n, r) => n + r.impressions, 0)
  groupRows.splice(1, 0, {
    key: 'Not branded',
    clicks: nonBrand.reduce((n, r) => n + r.clicks, 0),
    impressions: nbImpr,
    ctr: nbImpr
      ? `${((nonBrand.reduce((n, r) => n + r.clicks, 0) / nbImpr) * 100).toFixed(1)}%`
      : '-',
    position: nbImpr
      ? (
          nonBrand.reduce((n, r) => n + r.position * r.impressions, 0) / nbImpr
        ).toFixed(1)
      : '-',
  })
  table(groupRows, cols(18))

  // Index status of every sitemap URL (URL Inspection API: 2,000 a day).
  const index = await fetch(`${SITE}/sitemap.xml`).then((r) => r.text())
  const groups = await Promise.all(
    locs(index).map(async (url) => ({
      sitemap: url.replace(`${SITE}/`, ''),
      urls: locs(await fetch(url).then((r) => r.text())),
    })),
  )
  const inspected = await pool(
    groups.flatMap(({ sitemap, urls }) =>
      urls.map((url) => ({ sitemap, url })),
    ),
    4,
    async ({ sitemap, url }) => {
      try {
        const { inspectionResult } = await api(
          'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect',
          { inspectionUrl: url, siteUrl: site.siteUrl },
        )
        const status = inspectionResult.indexStatusResult ?? {}
        return {
          sitemap,
          url,
          verdict: status.verdict,
          coverage: status.coverageState,
          lastCrawl: status.lastCrawlTime?.slice(0, 10) ?? null,
          googleCanonical: status.googleCanonical ?? null,
        }
      } catch (error) {
        return { sitemap, url, coverage: `error: ${error.message}` }
      }
    },
  )
  report.inspection = inspected
  heading('Index status per sitemap (URL Inspection)')
  for (const { sitemap } of groups) {
    const rows = inspected.filter((r) => r.sitemap === sitemap)
    const counts = {}
    for (const { coverage } of rows)
      counts[coverage] = (counts[coverage] ?? 0) + 1
    line(`  ${sitemap} (${rows.length})`)
    for (const [coverage, count] of Object.entries(counts).sort(
      (a, b) => b[1] - a[1],
    ))
      line(`    ${String(count).padStart(3)}  ${coverage}`)
  }
  const notIndexed = inspected.filter((r) => r.verdict !== 'PASS')
  if (notIndexed.length) {
    heading('Not indexed yet')
    for (const r of notIndexed)
      line(
        `  ${r.url.replace(SITE, '')}  (${r.coverage}${r.lastCrawl ? `, crawled ${r.lastCrawl}` : ''})`,
      )
  }
  const otherCanonical = inspected.filter(
    (r) => r.googleCanonical && r.googleCanonical !== r.url,
  )
  if (otherCanonical.length) {
    heading('Google chose a different canonical')
    for (const r of otherCanonical) line(`  ${r.url} → ${r.googleCanonical}`)
  }
}

// ------------------------------------------------------------------- GA4 --

const ga4 = async () => {
  const key = await serviceAccount()
  const api = googleApi(
    await googleToken(
      key,
      'https://www.googleapis.com/auth/analytics.readonly',
    ),
  )
  // The property the service account can see (GA4 Admin API).
  const { accountSummaries = [] } = await api(
    'https://analyticsadmin.googleapis.com/v1beta/accountSummaries',
  )
  const property = accountSummaries
    .flatMap((a) => a.propertySummaries ?? [])
    .find((p) => /unfollowers checker/i.test(p.displayName))
  if (!property)
    throw new Error(
      `no GA4 property visible; add ${key.client_email} as a Viewer in GA4 → Admin → Property access management`,
    )
  line(`\n# Google Analytics 4 (${property.property})`)
  const run = (body) =>
    api(
      `https://analyticsdata.googleapis.com/v1beta/${property.property}:runReport`,
      {
        dateRanges: [{ startDate: `${DAYS}daysAgo`, endDate: 'yesterday' }],
        ...body,
      },
    )
  const metric = (name) => ({ name })
  const dim = (name) => ({ name })
  const [totals, channels, sources, landing, events, countries, devices, ai] =
    await Promise.all([
      run({
        metrics: [
          'activeUsers',
          'sessions',
          'engagedSessions',
          'averageSessionDuration',
          'screenPageViews',
        ].map(metric),
      }),
      run({
        dimensions: [dim('sessionDefaultChannelGroup')],
        metrics: [metric('sessions'), metric('engagedSessions')],
        orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
      }),
      run({
        dimensions: [dim('sessionSource')],
        metrics: [metric('sessions')],
        orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
        limit: 15,
      }),
      run({
        dimensions: [dim('landingPage')],
        metrics: [
          metric('sessions'),
          metric('engagedSessions'),
          metric('keyEvents'),
        ],
        orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
        limit: 20,
      }),
      run({
        dimensions: [dim('eventName')],
        metrics: [metric('eventCount'), metric('totalUsers')],
        orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
        limit: 30,
      }),
      run({
        dimensions: [dim('country')],
        metrics: [metric('sessions')],
        orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
        limit: 10,
      }),
      run({
        dimensions: [dim('deviceCategory')],
        metrics: [metric('sessions')],
      }),
      run({
        dimensions: [dim('sessionSource')],
        metrics: [metric('sessions')],
        dimensionFilter: {
          filter: {
            fieldName: 'sessionSource',
            stringFilter: {
              matchType: 'FULL_REGEXP',
              value:
                '(?i).*(chatgpt|openai|perplexity|claude|copilot|gemini|meta\\.ai).*',
            },
          },
        },
      }),
    ])
  report.ga4 = {
    totals,
    channels,
    sources,
    landing,
    events,
    countries,
    devices,
    ai,
  }
  const rows = (res, dims, mets) =>
    (res.rows ?? []).map((r) => ({
      ...Object.fromEntries(
        dims.map((d, i) => [d, r.dimensionValues[i].value]),
      ),
      ...Object.fromEntries(mets.map((m, i) => [m, r.metricValues[i].value])),
    }))
  const t = rows(
    totals,
    [],
    ['users', 'sessions', 'engaged', 'avg', 'views'],
  )[0]
  heading(`Traffic, last ${DAYS} days`)
  line(
    t
      ? `  ${t.users} users, ${t.sessions} sessions (${t.engaged} engaged), ${t.views} page views, average session ${Math.round(t.avg)} s`
      : '  no data yet',
  )
  heading('Channels')
  table(rows(channels, ['key'], ['sessions', 'engaged']), [
    ['key', 22],
    ['sessions', 8],
    ['engaged', 8],
  ])
  heading('Sources')
  table(rows(sources, ['key'], ['sessions']), [
    ['key', 34],
    ['sessions', 8],
  ])
  heading('AI assistants (source)')
  const aiRows = rows(ai, ['key'], ['sessions'])
  if (aiRows.length)
    table(aiRows, [
      ['key', 34],
      ['sessions', 8],
    ])
  else line('  none yet')
  heading('Landing pages')
  table(rows(landing, ['key'], ['sessions', 'engaged', 'keyEvents']), [
    ['key', 48],
    ['sessions', 8],
    ['engaged', 8],
    ['keyEvents', 6],
  ])
  heading('Events')
  table(rows(events, ['key'], ['count', 'users']), [
    ['key', 24],
    ['count', 8],
    ['users', 6],
  ])
  heading('Countries')
  table(rows(countries, ['key'], ['sessions']), [
    ['key', 20],
    ['sessions', 8],
  ])
  heading('Devices')
  table(rows(devices, ['key'], ['sessions']), [
    ['key', 20],
    ['sessions', 8],
  ])
}

// ------------------------------------------------------------------ Bing --

const bing = async () => {
  const key = (
    await readFile(join(CONFIG_DIR, 'bing-api-key.txt'), 'utf8')
  ).trim()
  const call = async (method, params = {}) => {
    const query = new URLSearchParams({
      siteUrl: `${SITE}/`,
      ...params,
      apikey: key,
    })
    const response = await fetch(
      `https://ssl.bing.com/webmaster/api.svc/json/${method}?${query}`,
    )
    const text = await response.text()
    if (!response.ok)
      throw new Error(`${method}: ${response.status} ${text.slice(0, 200)}`)
    return JSON.parse(text).d
  }
  /** "/Date(1733443200000-0800)/" → "2024-12-06" */
  const day = (value) =>
    new Date(Number(/\d+/.exec(value)?.[0] ?? 0)).toISOString().slice(0, 10)

  line('\n# Bing Webmaster Tools')
  const since = isoDay(DAYS)
  const [traffic, queries, pages, crawl] = await Promise.all([
    call('GetRankAndTrafficStats'),
    call('GetQueryStats'),
    call('GetPageStats'),
    call('GetCrawlStats'),
  ])
  report.bing = { traffic, queries, pages, crawl }

  const recent = (traffic ?? []).filter((r) => day(r.Date) >= since)
  const sum = (rows, field) => rows.reduce((n, r) => n + (r[field] ?? 0), 0)
  heading(`Search performance since ${since}`)
  line(
    `  ${sum(recent, 'Clicks')} clicks, ${sum(recent, 'Impressions')} impressions`,
  )

  // Bing returns one row per query (or page) per week: add them up.
  const top = (rows) => {
    const byKey = new Map()
    for (const r of rows ?? []) {
      const key =
        r.Query.replace(/^https?:\/\/(www\.)?unfollowerschecker\.com/, '') ||
        '/'
      const sum = byKey.get(key) ?? {
        key,
        clicks: 0,
        impressions: 0,
        weighted: 0,
      }
      sum.clicks += r.Clicks
      sum.impressions += r.Impressions
      sum.weighted += (r.AvgImpressionPosition ?? 0) * r.Impressions
      byKey.set(key, sum)
    }
    return [...byKey.values()]
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 15)
      .map(({ weighted, ...r }) => ({
        ...r,
        position: r.impressions ? (weighted / r.impressions).toFixed(1) : '-',
      }))
  }
  const cols = [
    ['key', 48],
    ['clicks', 6],
    ['impressions', 11],
    ['position', 5],
  ]
  heading('Top queries (Bing keeps a rolling window)')
  table(top(queries), cols)
  heading('Top pages')
  table(top(pages), cols)

  const lastCrawl = (crawl ?? []).at(-1)
  if (lastCrawl) {
    heading(`Crawl, ${day(lastCrawl.Date)}`)
    line(
      `  crawled ${lastCrawl.CrawledPages}, in index ${lastCrawl.InIndex}, errors ${lastCrawl.CrawlErrors}, blocked by robots ${lastCrawl.BlockedByRobotsTxt}`,
    )
  }
}

// ------------------------------------------------------------------------

let failed = false
const onlyArg = process.argv.indexOf('--only')
const only = onlyArg > 0 ? process.argv[onlyArg + 1].toLowerCase() : null
for (const [name, run] of [
  ['Google', google],
  ['GA4', ga4],
  ['Bing', bing],
]) {
  if (only && name.toLowerCase() !== only) continue
  try {
    await run()
  } catch (error) {
    failed = true
    console.error(`\n${name}: ${error.message}`)
  }
}
await writeFile(
  join(CONFIG_DIR, 'seo-report.json'),
  JSON.stringify(report, null, 2),
)
line(`\nRaw data: ${join(CONFIG_DIR, 'seo-report.json')}`)
process.exitCode = failed ? 1 : 0
