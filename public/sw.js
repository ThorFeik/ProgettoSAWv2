const nomeCache = "gestionale-offline-v8";

self.addEventListener("install", evento => {
    console.log('Installing....')
    evento.waitUntil(
        caches.open(nomeCache).then(cache => cache.add(new Request("/offline.html", { cache: "reload" })))
    );
});

self.addEventListener("fetch", evento => {
    if (evento.request.mode === "navigate") {
        evento.respondWith(
            fetch(evento.request).catch(() => caches.match("/offline.html", { cacheName: nomeCache }))
        );
    }
});

self.addEventListener("push", evento => {
    const messaggio = evento.data?.text() || "Notifica di prova del gestionale, ciao!.";
    evento.waitUntil(
        self.registration.showNotification("Studio Dentistico", { body: messaggio })
    );
});
