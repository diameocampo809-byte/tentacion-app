self.addEventListener("install", e => {
e.waitUntil(
caches.open("cache").then(c => c.addAll(["juego.html"]))
);
});

self.addEventListener("fetch", e => {
e.respondWith(
caches.match(e.request).then(r => r || fetch(e.request))
);
});