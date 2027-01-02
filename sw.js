// TRM apps service worker: cache app shells only. Scan/API calls always go to network; photos are never cached.
const CACHE = "trm-apps-v14-cert";
const SHELL = ["scan.html", "fleet.html", "semi.html", "kitchen.html", "forklift.html", "site.html", "rental.html", "nonprofit.html", "retail.html", "shop.html", "cert.html", "apps.html",
  "manifest.webmanifest", "fleet-manifest.webmanifest", "semi-manifest.webmanifest", "kitchen-manifest.webmanifest", "forklift-manifest.webmanifest", "site-manifest.webmanifest", "rental-manifest.webmanifest", "nonprofit-manifest.webmanifest", "retail-manifest.webmanifest", "shop-manifest.webmanifest", "cert-manifest.webmanifest", "apps-manifest.webmanifest", "trm-manifest.webmanifest", "watch-favicon-v6.png", "watch-icon-v6-180.png", "watch-icon-v6-192.png", "watch-icon-v6-512.png", "watch-icon-v6-maskable-512.png", "loading-watch.webp",
  ];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.pathname.includes("/api/")) return; // never cache scans/reviews/reports
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(cache => cache.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match(
      u.pathname.endsWith("fleet.html") ? "fleet.html" :
      u.pathname.endsWith("semi.html") ? "semi.html" :
      u.pathname.endsWith("kitchen.html") ? "kitchen.html" :
      u.pathname.endsWith("forklift.html") ? "forklift.html" :
      u.pathname.endsWith("site.html") ? "site.html" :
      u.pathname.endsWith("rental.html") ? "rental.html" :
      u.pathname.endsWith("nonprofit.html") ? "nonprofit.html" :
      u.pathname.endsWith("retail.html") ? "retail.html" :
      u.pathname.endsWith("shop.html") ? "shop.html" :
      u.pathname.endsWith("cert.html") ? "cert.html" :
      u.pathname.endsWith("apps.html") ? "apps.html" : "scan.html"))));
});
