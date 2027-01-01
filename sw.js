const CACHE_NAME = "terraatlas-ks3-geo-v2.4-guided";
const ASSETS = [
  "./", "./index.html", "./manifest.json", "./icon.svg", "./css/styles.css?v=24",
  "./data/syllabus.js?v=24", "./data/terms.js?v=24", "./data/labs.js?v=24", "./data/questions.js?v=24", "./data/writing.js?v=24",
  "./js/storage.js?v=24", "./js/svgs.js?v=24", "./js/views-dashboard.js?v=24", "./js/views-terms.js?v=24",
  "./js/views-labs.js?v=24", "./js/views-practice.js?v=24", "./js/views-writing.js?v=24", "./js/views-analytics.js?v=24", "./js/app.js?v=24"
];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" })
      .then(res => { const cl = res.clone(); caches.open(CACHE_NAME).then(c => c.put(e.request, cl)); return res; })
      .catch(() => caches.match(e.request))
  );
});
