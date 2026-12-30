/* Membuat aplikasi bisa dibuka tanpa internet.
   File aplikasi: ambil versi terbaru dari jaringan, pakai salinan bila jaringan tidak ada atau lambat.
   Font: pakai salinan dulu. */
const CACHE = 'sk150-v29';
const APP = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'];
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Bangers&family=JetBrains+Mono:wght@500;700;800&family=Space+Grotesk:wght@500;700&display=swap';
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

async function saveFonts(cache){
  const res = await fetch(FONT_CSS);
  if (!res.ok) return;
  const files = [...(await res.clone().text()).matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]);
  await cache.put(FONT_CSS, res);
  await Promise.allSettled(files.map(u => cache.add(u)));
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(APP.map(u => new Request(u, { cache:'reload' })));
    await saveFonts(cache).catch(() => {});      // tanpa font aplikasi tetap jalan
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith('sk150-') && name !== CACHE) await caches.delete(name);
    await self.clients.claim();
  })());
});

async function fromNetwork(request, cache, key){
  const abort = new AbortController(), timer = setTimeout(() => abort.abort(), 4000);
  try {
    const res = await fetch(request.url, { cache:'no-cache', signal:abort.signal });
    if (!res.ok) throw new Error(res.status);
    await cache.put(key, res.clone());
    return res;
  } finally { clearTimeout(timer); }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (FONT_HOSTS.includes(url.hostname)){
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const saved = await cache.match(req.url, { ignoreVary:true });
      if (saved) return saved;
      const res = await fetch(req);
      if (res.ok) await cache.put(req.url, res.clone());
      return res;
    })());
    return;
  }

  if (url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = req.mode === 'navigate' ? new URL('./', self.registration.scope).href : req.url;
    try { return await fromNetwork(req, cache, key); }
    catch { return (await cache.match(key, { ignoreSearch:true, ignoreVary:true })) || Response.error(); }
  })());
});
