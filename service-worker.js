const CACHE_NAME = "sophar-shell-v64";
const APP_FILES = [
    "./",
    "./index.html",
    "./work.html",
    "./project.html",
    "./about.html",
    "./manifest.webmanifest",
    "./css/style.css?v=64",
    "./css/animations.css",
    "./css/responsive.css?v=64",
    "./assets/fonts/futura-100-lao/Futura100LAO-Regular.woff2",
    "./assets/fonts/futura-100-lao/Futura100LAO-Medium.woff2",
    "./assets/fonts/futura-100-lao/Futura100LAO-Demibold.woff2",
    "./assets/fonts/futura-100-lao/Futura100LAO-Bold.woff2",
    "./js/config.js",
    "./js/safe-html.js",
    "./js/language.js?v=64",
    "./js/about.js?v=64",
    "./js/portfolio.js",
    "./js/main.js",
    "./data/profile.js?v=64",
    "./data/projects.js",
    "./assets/logo/favicon.svg",
    "./assets/logo/sophar-signature.png",
    "./assets/logo/app-icon-192.png",
    "./assets/logo/app-icon-512.png",
    "./assets/logo/apple-touch-icon.png",
    "./assets/icons/html5.svg",
    "./assets/icons/photoshop.svg",
    "./assets/icons/illustrator.svg",
    "./assets/icons/canva.svg",
    "./assets/icons/css.svg",
    "./assets/icons/javascript.svg",
    "./assets/icons/nextdotjs.svg",
    "./assets/icons/sparkles.svg",
    "./assets/icons/typescript.svg",
    "./assets/icons/php.svg",
    "./assets/icons/git.svg",
    "./assets/icons/github.svg",
    "./assets/icons/openai.svg",
    "./assets/icons/claude.svg",
    "./assets/images/profile/profile.png",
    "./assets/images/profile/about.png",
    "./assets/images/profile/education.png",
    "./assets/images/projects/project-01.jpg",
    "./assets/images/projects/project-02.jpg",
    "./assets/images/projects/project-03.jpg",
    "./assets/images/projects/project-04.jpg",
    "./assets/images/projects/project-05.jpg",
    "./assets/images/projects/project-06.jpg"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(
                APP_FILES.map(path => new Request(new URL(path, self.registration.scope), { cache: "reload" }))
            ))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys
                    .filter(key => key.startsWith("sophar-shell-") && key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", event => {
    const request = event.request;
    const url = new URL(request.url);

    if (request.method !== "GET" || url.origin !== self.location.origin) return;

    event.respondWith(
        (async () => {
            let response;
            try {
                response = await fetch(request, { cache: "no-cache" });
            } catch {
                const cached = await caches.match(request, { ignoreSearch: request.mode === "navigate" });
                if (cached) return cached;
                if (request.mode === "navigate") return (await caches.match("./index.html")) || Response.error();
                return Response.error();
            }

            if (response.ok && response.type === "basic") {
                try {
                    const cache = await caches.open(CACHE_NAME);
                    await cache.put(request, response.clone());
                } catch (error) {
                    console.warn("Could not update the offline cache for:", request.url, error);
                }
            }
            return response;
        })()
    );
});
