const cachePrefix = `portfolio:${self.registration.scope}:`;
const cacheName = `${cachePrefix}v4`;
const assets = ["./", "./index.html", "./treina-comigo.html", "./prato-da-gracy.html", "./gracy-responde.html", "./style.css", "./app.js", "./manifest.webmanifest", "./treino.jpg", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(assets)));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys
    .filter((key) => key.startsWith(cachePrefix) && key !== cacheName)
    .map((key) => caches.delete(key)))));
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(() => caches.open(cacheName).then(async (cache) => (await cache.match(request, { ignoreSearch: true })) ?? cache.match("./"))));
    return;
  }
  event.respondWith(caches.open(cacheName).then(async (cache) => (await cache.match(request)) ?? fetch(request)));
});
