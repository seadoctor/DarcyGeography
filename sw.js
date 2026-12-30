const CACHE_NAME = "terraatlas-ks3-geo-v6-closedbook";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.svg",
  "./css/styles.css",
  "./data/syllabus.js",
  "./data/terms.js",
  "./data/labs.js",
  "./data/questions.js",
  "./data/writing.js",
  "./js/storage.js",
  "./js/svgs.js",
  "./js/views-dashboard.js",
  "./js/views-terms.js",
  "./js/views-labs.js",
  "./js/views-practice.js",
  "./js/views-writing.js",
  "./js/views-analytics.js",
  "./js/app.js"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(e.request, clone));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
