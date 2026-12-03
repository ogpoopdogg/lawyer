// Pocket Counsel service worker: lets it install as an app and open with no signal.
// - Its own files open from the copy saved on the device, at once; the newest copy is downloaded in the
//   background and used next time. Nothing saved yet (first visit): from the network.
// - pdf.js, mammoth and the fonts never change at the same address, so the saved copy is used first.
const CACHE = "counsel-v1";
const SHELL = ["./", "pocket-counsel.html", "pocket-counsel.webmanifest", "icon.svg", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "favicon-32.png", "../timeclock/tc-core.js", "../timeclock/firebase-config.js"];
const LIBS = /^https:\/\/(www\.gstatic\.com\/firebasejs\/|cdn\.jsdelivr\.net\/npm\/|fonts\.googleapis\.com\/|fonts\.gstatic\.com\/)/;

self.addEventListener("install", e => {
    e.waitUntil(caches.open(CACHE)
        .then(c => Promise.all(SHELL.map(u => c.add(new Request(u, { cache: "no-cache" })).catch(() => {}))))
        .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
    e.waitUntil(caches.keys()
        .then(keys => Promise.all(keys.filter(k => k.startsWith("counsel-") && k !== CACHE).map(k => caches.delete(k))))
        .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
    const req = e.request;
    if (req.method !== "GET") return;
    if (LIBS.test(req.url)) { e.respondWith(savedFirst(req)); return; }
    if (new URL(req.url).origin !== self.location.origin) return;
    e.respondWith(savedThenUpdate(e));
});
async function savedFirst(req) {
    const c = await caches.open(CACHE);
    const hit = await c.match(req.url, { ignoreVary: true });
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok || res.type === "opaque") c.put(req.url, res.clone()).catch(() => {});
    return res;
}
async function savedThenUpdate(e) {
    const req = e.request, url = req.url.split("#")[0].split("?")[0];
    const c = await caches.open(CACHE);
    const saved = await c.match(url) || (req.mode === "navigate" ? await c.match(new URL("pocket-counsel.html", self.registration.scope).href) : null);
    const fresh = fetch(new Request(req.url, { cache: "no-cache", credentials: "same-origin", redirect: "follow" })).then(async res => {
        if (res.redirected) res = new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers: res.headers });
        if (res.ok && res.type === "basic") await c.put(url, res.clone()).catch(() => {});
        return res;
    });
    e.waitUntil(fresh.catch(() => {}));
    return saved || fresh;
}
