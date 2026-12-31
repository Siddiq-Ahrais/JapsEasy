const cacheName = 'japseasy-static-v4'
const shell = [
  '/', '/index.html', '/manifest.webmanifest', '/mark.svg',
  '/data/dictionary.json', '/data/kanji.json', '/data/grammar.json', '/data/strokes.json',
  '/icons/icon-192.png', '/icons/icon-512.png', '/icons/icon-maskable-512.png',
  /* build assets */
]

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(cacheName)
      .then(cache => cache.addAll(shell.map(path => new Request(path, { cache: 'reload', credentials: 'omit' }))))
      .then(() => self.skipWaiting()),
  )
})

// Let an update wait until existing tabs close so lessons in progress are uninterrupted.
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names.filter(name => name.startsWith('japseasy-static-') && name !== cacheName)
      .map(name => caches.delete(name)))
    const cache = await caches.open(cacheName)
    for (const request of await cache.keys()) {
      const { pathname } = new URL(request.url)
      if (pathname.startsWith('/assets/') && !shell.includes(pathname)) await cache.delete(request)
    }
    await self.clients.claim()
  })())
})

async function navigate(request) {
  try {
    return await fetch(request)
  } catch {
    const page = await (await caches.open(cacheName)).match('/index.html')
    // Pages canonicalizes /index.html to /. Chrome rejects a redirected response
    // for a different navigation URL, so return the cached body with a fresh URL list.
    if (!page) return Response.error()
    return new Response(page.body, { headers: page.headers })
  }
}

async function staticResource(request) {
  const cache = await caches.open(cacheName)
  const hit = await cache.match(request)
  if (hit) return hit
  const response = await fetch(request)
  if (response.ok && !response.redirected && !response.headers.get('content-type')?.includes('text/html')) {
    try { await cache.put(request, response.clone()) } catch { /* Storage may be full. */ }
  }
  return response
}

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET' || request.headers.has('Authorization') || request.headers.has('X-BYOK-Key')) return
  const { origin, pathname } = new URL(request.url)
  if (origin !== self.location.origin || pathname === '/api' || pathname.startsWith('/api/')) return
  if (request.mode === 'navigate') event.respondWith(navigate(request))
  else if (pathname.startsWith('/assets/') || pathname.startsWith('/data/') || shell.includes(pathname)) {
    event.respondWith(staticResource(request))
  }
})
