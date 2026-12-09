const CACHE_NAME = "urbanwear-v1";

const ARCHIVOS = [
    "/offline.html",
    "/icons/icon-192.png",
    "/icons/icon-512.png"
];

self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(ARCHIVOS);
        })
    );

    self.skipWaiting();
});

self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys().then(nombres => {

            return Promise.all(
                nombres
                    .filter(nombre =>
                        nombre.startsWith("urbanwear-") &&
                        nombre !== CACHE_NAME
                    )
                    .map(nombre => caches.delete(nombre))
            );

        }).then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") {
        return;
    }

    if (event.request.mode === "navigate") {

        event.respondWith(
            fetch(event.request).catch(() => {
                return caches.match("/offline.html");
            })
        );

    }

});