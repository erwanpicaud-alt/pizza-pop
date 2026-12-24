const CACHE = "pizzapop-v31";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Avec internet: on prend toujours la derniere version (3 s maximum d'attente). Sans internet: la copie gardee.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const nav = e.request.mode === "navigate";
  e.respondWith((async () => {
    const hit = await caches.match(e.request, { ignoreSearch: nav });
    const net = fetch(e.request, nav ? { cache: "no-cache" } : undefined).then(r => { if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; });
    if (nav) { try { return await Promise.race([net, new Promise((_, no) => setTimeout(no, 3000))]); } catch (err) { return hit || net.catch(() => hit); } }
    return hit || net.catch(() => hit);
  })());
});
