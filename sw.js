// TRM apps service worker: cache app shells only. Scan/API calls always go to network; photos are never cached.
const CACHE = "trm-apps-v4-loader";
const SHELL = ["scan.html", "fleet.html", "semi.html", "apps.html",
  "manifest.webmanifest", "fleet-manifest.webmanifest", "semi-manifest.webmanifest", "apps-manifest.webmanifest",
  "risk-scan-icon-180.png", "risk-scan-icon-192.png", "risk-scan-icon-512.png",
  "fleet-scan-icon-180.png", "fleet-scan-icon-192.png", "fleet-scan-icon-512.png",
  "semi-scan-icon-180.png", "semi-scan-icon-192.png", "semi-scan-icon-512.png",
  "apps-icon-180.png", "apps-icon-192.png", "apps-icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.pathname.includes("/api/")) return; // never cache scans/reviews/reports
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(cache => cache.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match(
      u.pathname.endsWith("fleet.html") ? "fleet.html" :
      u.pathname.endsWith("semi.html") ? "semi.html" :
      u.pathname.endsWith("apps.html") ? "apps.html" : "scan.html"))));
});
