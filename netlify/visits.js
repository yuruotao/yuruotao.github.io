import { createHash } from 'node:crypto'
import { setTimeout as delay } from 'node:timers/promises'

const key = 'last-30-days'
const origins = new Set(['https://yuruotao.com', 'https://www.yuruotao.com', 'https://yuruotao.github.io'])
const bot = /bot\b|crawler|spider|preview|headless|lighthouse|prerender|facebookexternalhit|slurp|curl\/|wget\//i

// Store one last-seen day and a coarse region per browser, never a page history.
function update(state, day, visit, pages) {
  for (const [id, row] of Object.entries(state.browsers)) {
    if (row[0] <= day - 30) delete state.browsers[id]
  }
  for (const d of Object.keys(state.views)) {
    if (Number(d) <= day - 30) delete state.views[d]
  }
  // Older counters have only site-wide totals. Keep page counts separate
  // from browser IDs, with one bucket per UTC day.
  state.pageViews ??= {}
  for (const d of Object.keys(state.pageViews)) {
    if (Number(d) <= day - 30) delete state.pageViews[d]
  }
  if (visit) {
    state.views[day] = (state.views[day] || 0) + 1
    state.browsers[visit.id] = [day, visit.country, visit.mobile]
    if (pages.has(visit.page)) {
      const counts = state.pageViews[day] ??= {}
      counts[visit.page] = (counts[visit.page] || 0) + 1
    }
  }
  const byPage = new Map()
  for (const counts of Object.values(state.pageViews)) {
    for (const [page, count] of Object.entries(counts)) {
      if (pages.has(page)) byPage.set(page, (byPage.get(page) || 0) + count)
    }
  }
  let topPage = null
  for (const [key, views] of byPage) {
    if (!topPage || views > topPage.views || (views === topPage.views && key < topPage.key)) {
      topPage = { key, views }
    }
  }
  const byCountry = new Map()
  let mobile = 0
  for (const [, code, phone] of Object.values(state.browsers)) {
    if (phone) mobile++
    if (code) byCountry.set(code, (byCountry.get(code) || 0) + 1)
  }
  return {
    users: Object.keys(state.browsers).length,
    views: Object.values(state.views).reduce((a, b) => a + b, 0),
    topPage,
    mobile,
    places: Array.from(byCountry, ([code, count]) => ({ code, count }))
      .sort((a, b) => b.count - a.count || a.code.localeCompare(b.code)),
  }
}

// Conditional writes keep two simultaneous page views from overwriting each other.
export async function tally(store, visit, now = Date.now(), pages = new Set()) {
  const day = Math.floor(now / 86400000)
  for (let attempt = 0; attempt < 6; attempt++) {
    const prior = await store.getWithMetadata(key, { type: 'json' })
    const state = prior?.data ?? { views: {}, browsers: {} }
    const totals = update(state, day, visit, pages)
    if (!visit) return totals
    const condition = prior ? { onlyIfMatch: prior.etag } : { onlyIfNew: true }
    const { modified } = await store.setJSON(key, state, condition)
    if (modified) return totals
    await delay(15 + Math.random() * 30 * (attempt + 1))
  }
  throw new Error('Busy visitor counter')
}

export async function respond(request, context, openStore, pages) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  }
  const reply = (status, data) => Response.json(data, { status, headers })
  const h = request.headers
  let visit
  if (request.method === 'POST') {
    if (!origins.has(h.get('origin'))) return reply(403, null)
    const ua = h.get('user-agent') || ''
    if (ua && !bot.test(ua) && h.get('dnt') !== '1' && h.get('sec-gpc') !== '1') {
      if (Number(h.get('content-length')) > 256) return reply(413, null)
      // Keep accepting the token-only format from already open tabs.
      const body = await request.text()
      if (body.length > 256) return reply(413, null)
      const [token, page, extra] = body.split('\n')
      if (!/^[0-9a-f]{32}$/.test(token) || extra !== undefined) return reply(400, null)
      const code = context.geo?.country?.code?.toUpperCase()
      visit = {
        page,
        id: createHash('sha256').update(token).digest('hex').slice(0, 24),
        country: /^[A-Z]{2}$/.test(code) && code !== 'XX' ? code : null,
        mobile: h.get('sec-ch-ua-mobile') === '?1' || /iPhone|iPod|Mobile|IEMobile|Opera Mini/i.test(ua),
      }
    }
  } else if (request.method !== 'GET') {
    return reply(405, null)
  }
  try {
    return reply(200, await tally(openStore(), visit, Date.now(), pages))
  } catch {
    // Do not log a request, identifier or location when storage is unavailable.
    console.error('Visitor totals temporarily unavailable')
    return reply(503, null)
  }
}
