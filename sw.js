const nomeCache = "gestionale-offline-v1";

self.addEventListener("install", evento => {
    console.log('Installing....')
    evento.waitUntil(
        caches.open(nomeCache).then(cache => cache.add("/offline.html"))
    );
});

self.addEventListener("fetch", evento => {
    if (evento.request.mode === "navigate") {
        evento.respondWith(
            fetch(evento.request).catch(() => caches.match("/offline.html"))
        );
    }
});