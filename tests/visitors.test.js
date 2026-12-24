import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { BlobsServer } from '@netlify/blobs/server'
import { getStore, setEnvironmentContext } from '@netlify/blobs'
import visitors from '../netlify/functions/visitors.mjs'
import { respond, tally } from '../netlify/visits.js'

const day = 86400000
const origin = 'https://yuruotao.com'

test('production handler shares totals across hosts and never exposes individual tokens', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'visitor-test-'))
  const server = new BlobsServer({ directory })
  const { port } = await server.start()
  t.after(async () => {
    await server.stop()
    await rm(directory, { recursive: true, force: true })
  })
  const url = 'http://127.0.0.1:' + port
  setEnvironmentContext({ apiURL: url, edgeURL: url, uncachedEdgeURL: url, siteID: 'local', token: 'unit-test' })
  const visit = (body, headers = {}, code = 'JP') => visitors(new Request(origin + '/api/visitors', {
    method: body ? 'POST' : 'GET', body,
    headers: { origin, 'user-agent': 'Test browser', ...headers },
  }), { geo: { country: { code } }, ip: '192.0.2.123' })
  const alice = 'a'.repeat(32)
  const bob = 'b'.repeat(32)
  assert.deepEqual(await (await visit()).json(), { users: 0, mobile: 0, views: 0, places: [], topPage: null })
  const first = await visit(alice)
  assert.equal(first.headers.get('Access-Control-Allow-Origin'), '*')
  assert.deepEqual(await first.json(), { users: 1, views: 1, mobile: 0, places: [{ code: 'JP', count: 1 }], topPage: null })
  await visit(alice)
  await visit(bob, { origin: 'https://yuruotao.github.io', 'user-agent': 'iPhone Mobile' }, 'cn')
  // A region change does not create another unique browser.
  await visit(alice, {}, 'CN')
  const expected = { users: 2, views: 4, mobile: 1, places: [{ code: 'CN', count: 2 }], topPage: null }
  assert.equal((await visit('invalid')).status, 400)
  assert.equal((await visit(bob, { origin: 'https://unrelated.example' })).status, 403)
  for (const headers of [{ 'sec-gpc': '1' }, { dnt: '1' }, { 'user-agent': 'Googlebot' }]) {
    assert.deepEqual(await (await visit(alice, headers)).json(), expected)
  }
  assert.deepEqual(await (await visit()).json(), expected)
  const saved = await getStore('visitor-totals').get('last-30-days')
  assert.doesNotMatch(saved, /192\.0\.2\.123|aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa|bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb|iPhone|Test browser/)
  const unknown = await (await visit('c'.repeat(32), {}, '')).json()
  assert.deepEqual(unknown, { ...expected, users: 3, views: 5 })
})

function memoryStore() {
  let row = null
  let writes = 0
  return {
    async getWithMetadata() { return structuredClone(row) },
    async setJSON(_, data, condition) {
      if (row ? condition.onlyIfMatch !== row.etag : !condition.onlyIfNew) return { modified: false }
      row = { data: structuredClone(data), etag: String(++writes) }
      return { modified: true }
    },
  }
}

test('day 30 expires old browsers and old views while a returning visitor remains', async () => {
  const store = memoryStore()
  const user = { id: 'u', country: 'GB', mobile: true }
  await tally(store, user, 0)
  await tally(store, { ...user, id: 'v' }, 0)
  await tally(store, user, day)
  assert.equal((await tally(store, null, 30 * day - 1)).views, 3)
  assert.deepEqual(await tally(store, null, 30 * day), {
    views: 1, mobile: 1, users: 1, places: [{ code: 'GB', count: 1 }], topPage: null,
  })
  assert.equal((await tally(store, null, 31 * day)).users, 0)
})

test('concurrent page views survive write conflicts and read-only refreshes', async () => {
  const store = memoryStore()
  const pages = new Set(['cv'])
  await Promise.all(['a', 'a', 'b', 'c'].map(id => tally(store, { id, country: 'US', page: 'cv' }, 0, pages)))
  for (let i = 0; i < 2; i++) {
    assert.deepEqual(await tally(store, null, 0, pages), {
      users: 3, views: 4, mobile: 0, places: [{ code: 'US', count: 3 }],
      topPage: { key: 'cv', views: 4 },
    })
  }
})

test('ranks exact published pages and stores no per-browser paths or arbitrary keys', async () => {
  const store = memoryStore()
  const paper = 'publications/charging-access'
  const course = 'projects/roadmap/analysis'
  const pages = new Set([paper, course])
  const post = (page, headers = {}) => respond(new Request(origin + '/api/visitors', {
    method: 'POST', body: 'a'.repeat(32) + '\n' + page,
    headers: { origin, 'user-agent': 'Test browser', ...headers },
  }), {}, () => store, pages)
  for (const page of ['index', 'projects', 'publications', 'cv?private=1', '__proto__', 'https://unrelated.example/']) {
    assert.equal((await (await post(page)).json()).topPage, null)
  }
  assert.equal((await post('x'.repeat(256))).status, 413)
  assert.equal((await post('cv\nother')).status, 400)
  assert.equal((await (await post(paper, { dnt: '1' })).json()).topPage, null)
  await post(paper)
  const tie = await (await post(course)).json()
  assert.deepEqual(tie.topPage, { key: course, views: 1 })
  const most = await (await post(paper, { origin: 'https://yuruotao.github.io' })).json()
  assert.deepEqual(most.topPage, { key: paper, views: 2 })
  assert.equal(most.views, 9)
  assert.equal(most.users, 1)
  const { data } = await store.getWithMetadata()
  assert.deepEqual(Object.values(data.pageViews), [{ [paper]: 2, [course]: 1 }])
  assert.doesNotMatch(JSON.stringify(data.browsers), /charging-access|analysis/)
  assert.doesNotMatch(JSON.stringify(most), /analysis/)
})

test('migrates existing counts, excludes removed pages and expires each UTC day separately', async () => {
  const store = memoryStore()
  await store.setJSON('', { browsers: { old: [0, 'US', false] }, views: { 0: 18 } }, { onlyIfNew: true })
  const pages = new Set(['cv', 'projects/software'])
  const record = (page, date) => tally(store, { id: 'new', page }, date * day, pages)
  await record('cv', 0)
  await record('cv', 0)
  await record('cv', 1)
  await record('projects/software', 1)
  const result = await record('projects/software', 2)
  assert.equal(result.views, 23)
  assert.equal(result.users, 2)
  assert.deepEqual(result.topPage, { key: 'cv', views: 3 })
  const removed = await tally(store, null, 2 * day, new Set(['projects/software']))
  assert.deepEqual(removed.topPage, { key: 'projects/software', views: 2 })
  assert.deepEqual((await tally(store, null, 30 * day, pages)).topPage, { key: 'projects/software', views: 2 })
  assert.deepEqual((await tally(store, null, 31 * day, pages)).topPage, { key: 'projects/software', views: 1 })
  assert.equal((await tally(store, null, 32 * day, pages)).topPage, null)
  await record('index', 32)
  assert.deepEqual((await store.getWithMetadata()).data.pageViews, {})
})

test('navigation counts actual pages and respects privacy settings', async t => {
  const { trackVisitors, totals, refreshVisitors } = await import('../src/visitors.js')
  const { createMemoryHistory, createRouter } = await import('vue-router')
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', name: 'index', component: {} }, { path: '/cv/', name: 'cv', component: {} }],
  })
  const calls = []
  const entries = new Map()
  const stub = (name, value) => {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name)
    Object.defineProperty(globalThis, name, { configurable: true, value })
    t.after(() => previous ? Object.defineProperty(globalThis, name, previous) : Reflect.deleteProperty(globalThis, name))
  }
  stub('localStorage', { getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k, v) })
  stub('location', { hostname: 'yuruotao.com' })
  stub('navigator', {})
  stub('fetch', async (url, options) => {
    calls.push(options)
    return Response.json({ users: 1, views: calls.filter(c => c.method === 'POST').length, mobile: 0, places: [] })
  })
  trackVisitors(router, true)
  await router.push('/')
  await router.push('/#news')
  await router.push('/cv/?private=example#awards')
  await router.push('/cv/')
  await router.push('/cv/?lang=en')
  await router.push('/cv')
  await refreshVisitors()
  assert.deepEqual(calls.map(c => c.method), ['POST', 'POST', 'GET'])
  const [token, page] = calls[0].body.split('\n')
  assert.match(token, /^[a-f0-9]{32}$/)
  assert.equal(page, 'index')
  assert.equal(calls[1].body, token + '\ncv')
  assert.equal(totals.value.views, 2)
  navigator.globalPrivacyControl = true
  await router.push('/')
  assert.equal(calls.at(-1).method, 'GET')
  assert.equal(calls.at(-1).body, undefined)
})
