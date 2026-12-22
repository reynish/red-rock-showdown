// Vite supplies files and revision from the completed production build.
const scope = self.registration.scope;
const prefix = 'red-rock-showdown:' + scope + ':';
const cacheName = prefix + revision;
const assets = new Map(files.map(([path, integrity]) => [new URL(path, scope).href, integrity]));

// addAll commits only a complete build. Reject stale responses during a rollout.
self.addEventListener('install', event => {
  const requests = Array.from(assets, ([url, integrity]) =>
    new Request(url, { cache: 'reload', integrity }));
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(requests)).then(() => self.skipWaiting()));
});

// Earlier bundles have no controllerchange listener. Navigate controlled game
// windows into the complete new cache, including tabs still on those bundles.
// Don't await navigation here: its fetch waits for activation to finish.
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.matchAll({ type: 'window' }).then(clients => {
    for (const client of clients) {
      const url = new URL(client.url);
      url.search = url.hash = '';
      if (url.href === scope || url.href === index) {
        client.navigate(client.url).catch(() => {}); // Tab may have closed.
      }
    }
  }));
  event.waitUntil(caches.keys().then(keys => {
    // CacheStorage lists caches in creation order. Never remove a newer install.
    const current = keys.indexOf(cacheName);
    if (current < 0) return;
    return Promise.all(keys.slice(0, current)
      .filter(key => key.startsWith(prefix) && /^[a-f0-9]{64}$/.test(key.slice(prefix.length)))
      .map(key => caches.delete(key)));
  }));
});

const index = new URL('index.html', scope).href;
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (request.mode === 'navigate') {
    url.search = '';
    url.hash = '';
    if (url.href === scope) url.href = index;
  }
  const integrity = assets.get(url.href);
  if (!integrity) return;

  event.respondWith(caches.open(cacheName).then(async cache => {
    const cached = await cache.match(url.href);
    return cached ?? fetch(url.href, { integrity });
  }));
});
