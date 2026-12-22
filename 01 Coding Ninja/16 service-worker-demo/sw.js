const CACHE_NAME = "shopping-store-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js"
];


// INSTALL EVENT
self.addEventListener("install", (event) => {

    console.log("Service Worker Installing...");

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then((cache) => {

                return cache.addAll(FILES_TO_CACHE);

            })

    );

});


// ACTIVATE EVENT
self.addEventListener("activate", (event) => {

    console.log("Service Worker Activated!");

    event.waitUntil(

        caches.keys().then((cacheNames) => {

            return Promise.all(

                cacheNames.map((cacheName) => {

                    if (cacheName !== CACHE_NAME) {

                        return caches.delete(cacheName);

                    }

                })

            );

        })

    );

});


// FETCH EVENT
self.addEventListener("fetch", (event) => {

    event.respondWith(

        caches.match(event.request)
            .then((cachedResponse) => {

                // Return cached file if available
                if (cachedResponse) {

                    return cachedResponse;

                }

                // Otherwise request from network
                return fetch(event.request);

            })

    );

});