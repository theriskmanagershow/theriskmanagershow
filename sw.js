// Risk Scan service worker: cache the app shell only. Scan/API calls always go to network; photos are never cached.
const CACHE = "risk-scan-v1";
const SHELL = ["scan.html", "manifest.webmanifest", "risk-scan-icon-192.png", "risk-scan-icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.pathname.includes("/api/")) return; // never cache scans/reviews
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(cache => cache.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("scan.html"))));
});
