// Only request reviewed Drive files. Keep cookies and Drive redirects off the public site.
import files from '../../content/drive-assets.json' with { type: 'json' }

export const config = {
  path: ['/papers/*', '/archive/*', '/images/portrait.png'],
  cache: 'manual',
}

const types = {
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', pdf: 'application/pdf',
  zip: 'application/zip', rar: 'application/vnd.rar', dwg: 'image/vnd.dwg',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
}

export default async function serve(request, context) {
  if (!['GET', 'HEAD'].includes(request.method)) return context.next()
  let path
  try {
    path = decodeURIComponent(new URL(request.url).pathname).normalize('NFC')
  } catch {
    return new Response(null, { status: 400 })
  }
  const file = files[path]
  if (!file?.id) return context.next()
  const suffix = path.split('.').pop().toLowerCase()
  const type = types[suffix]
  if (!type) return context.next()
  // Use the verified build copy for partial or HEAD requests (including PDF.js seeking).
  if (request.headers.has('range') || request.method === 'HEAD') return context.next()
  const url = 'https://drive.usercontent.google.com/download?id=' + file.id + '&export=download&confirm=t'
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(9000) })
    if (response.status !== 200 || Number(response.headers.get('content-length')) !== file.bytes ||
        response.headers.get('content-type')?.includes('text/html')) {
      await response.body?.cancel()
      return context.next()
    }
    const data = await response.arrayBuffer()
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', data))
    const actual = Array.from(digest, n => n.toString(16).padStart(2, '0')).join('')
    if (actual !== file.sha256) return context.next()
    const inline = /^(png|jpg|jpeg|pdf)$/.test(suffix)
    return new Response(data, {
      headers: {
        'Content-Type': type,
        'Content-Disposition': (inline ? 'inline' : 'attachment') +
          "; filename*=UTF-8''" + encodeURIComponent(path.split('/').pop()),
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=3600',
        'Netlify-CDN-Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=3600',
        'X-Asset-Source': 'drive',
      },
    })
  } catch {
    return context.next()
  }
}
