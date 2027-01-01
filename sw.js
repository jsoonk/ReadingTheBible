// 오프라인에서도 열리도록 화면 파일을 보관합니다. (새 배포가 있으면 인터넷 연결 시 자동 갱신)
const CACHE = "bible365-v2";
const SHELL = [
  "/", "/index.html", "/manifest.json", "/favicon.ico",
  "/css/bootstrap.min.css", "/css/style.css",
  "/js/theme.js", "/js/bible-data.js", "/js/app.js", "/js/sw-register.js",
  "/icons/banner.png", "/icons/icon-192.png", "/icons/icon-512.png"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // 인터넷이 되면 항상 최신 파일, 안 되면 보관해 둔 파일
  e.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match("/index.html")))
  );
});
