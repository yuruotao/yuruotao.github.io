import { getStore } from '@netlify/blobs'
import { respond } from '../visits.js'

export const config = {
  path: '/api/visitors',
  rateLimit: { windowLimit: 90, windowSize: 60, aggregateBy: ['ip', 'domain'], action: 'rate_limit' },
}

export default function visitors(request, context) {
  return respond(request, context, () => getStore({ name: 'visitor-totals', consistency: 'strong' }))
}
