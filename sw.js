// Keeps a copy of the app, the model and the engine on the phone, so it opens fast and works offline.
const CACHE = "facecheck-v2";
const APP_FILES = ["./", "index.html", "manifest.json", "labels.json", "model.tflite", "icon-192.png", "icon-512.png",
  "sounds/gate-assaf.mp3", "sounds/gate-dan.mp3", "sounds/gate-eithan.mp3", "sounds/gate-yonatan.mp3"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(APP_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.host === "cdn.jsdelivr.net") {
    // Engine files never change for a fixed version: cache first.
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    })));
  } else if (url.origin === location.origin) {
    // App files: network first (so updates arrive), cache when offline.
    e.respondWith(fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true })));
  }
});
