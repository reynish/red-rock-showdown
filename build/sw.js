// Vite supplies files and revision from the completed production build.
const scope = self.registration.scope;
const prefix = 'red-rock-showdown:' + scope + ':';
const cacheName = prefix + revision;
const assets = new Map(files.map(([path, integrity]) => [new URL(path, scope).href, integrity]));

// addAll commits only a complete build. Reject stale responses during a rollout.
self.addEventListener('install', event => {
  const requests = Array.from(assets, ([url, integrity]) =>
    new Request(url, { cache: 'reload', integrity }));
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(requests)));
});

// Let the browser wait until all tabs using the prior build have closed.
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(prefix) && key !== cacheName)
    .map(key => caches.delete(key)))));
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
