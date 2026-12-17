import { shallowRef, ref } from 'vue'

export const totals = shallowRef(null)
export const unavailable = ref(false)
const endpoint = 'https://yuruotao.com/api/visitors'
const live = ['yuruotao.com', 'www.yuruotao.com', 'yuruotao.github.io']
const key = 'site-visitor'
let temporary
let latest = 0

function browserToken() {
  const now = Date.now()
  try {
    const stored = JSON.parse(localStorage.getItem(key))
    if (stored?.expires > now && /^[0-9a-f]{32}$/.test(stored.token)) return stored.token
  } catch { /* Storage can be disabled. */ }
  if (!temporary || temporary.expires <= now) {
    const token = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('')
    temporary = { token, expires: now + 30 * 86400000 }
    try { localStorage.setItem(key, JSON.stringify(temporary)) } catch { /* Use this tab only. */ }
  }
  return temporary.token
}

async function requestTotals(record) {
  const res = await fetch(endpoint, {
    method: record ? 'POST' : 'GET',
    body: record ? browserToken() : undefined,
    credentials: 'omit', referrerPolicy: 'origin', keepalive: record,
    signal: AbortSignal.timeout(10000),
  })
  if (!res.ok) throw new Error('Visitor data unavailable')
  const data = await res.json()
  if (![data?.users, data?.views, data?.mobile].every(n => Number.isSafeInteger(n) && n >= 0)
      || !Array.isArray(data.places)) throw new Error('Invalid totals')
  return data
}

export async function refreshVisitors(record = false) {
  const seq = ++latest
  unavailable.value = false
  try {
    // Never retry a write after a network failure. It could already have been saved.
    const data = await requestTotals(record).catch(error => {
      if (record) return requestTotals(false)
      throw error
    })
    if (seq === latest) totals.value = data
  } catch {
    if (seq === latest) unavailable.value = true
  }
}

export function trackVisitors(router, production = import.meta.env.PROD) {
  router.afterEach((to, from, failure) => {
    if (failure || !to.name || (from.name && to.path === from.path)) return
    const record = production && live.includes(location.hostname)
      && !navigator.globalPrivacyControl && navigator.doNotTrack !== '1' && !navigator.webdriver
    if (record || to.name === 'index') void refreshVisitors(record)
  })
}
