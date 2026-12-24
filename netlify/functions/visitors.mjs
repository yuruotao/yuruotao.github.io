import { existsSync, readFileSync } from 'node:fs'
import { getStore } from '@netlify/blobs'
import { respond } from '../visits.js'

// A checkout before its first static build can still serve site-wide totals.
const manifest = 'dist/visitor-pages.json'
const pages = new Set(existsSync(manifest) ? JSON.parse(readFileSync(manifest, 'utf8')) : [])

export const config = {
  path: '/api/visitors',
  rateLimit: { windowLimit: 90, windowSize: 60, aggregateBy: ['ip', 'domain'], action: 'rate_limit' },
}

export default function visitors(request, context) {
  return respond(request, context, () => getStore({ name: 'visitor-totals', consistency: 'strong' }), pages)
}
