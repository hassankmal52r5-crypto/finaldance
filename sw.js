const CACHE = "my3go-v10";
const ASSETS = ["./", "index.html", "manifest.webmanifest", "figs.js", "stickers.js", "stickers-all-1.js", "stickers-all-2.js", "extra.js", "figs2.js", "figs3_np.js", "figs3_photo.js", "figs3_tech.js", "clark.js", "clark_figs.js", "summ.js", "sim.js", "mindmap.js", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "favicon-32.png", "icon-quiz-192.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map(a=>new Request(a,{cache:"reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k.startsWith("my3go-")).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// inject the extra.js loader into served HTML (no index.html edit needed)
const CREDIT = '<div id="hk-credit" style="position:fixed;bottom:3px;left:0;right:0;text-align:center;font-size:10px;font-family:system-ui,sans-serif;opacity:.45;pointer-events:none;z-index:99999;direction:ltr;line-height:1.4">Designed by R.t:Hassan kmal</div>';
const TAG = '<script src="figs2.js" defer></' + 'script><script src="figs3_np.js" defer></' + 'script><script src="figs3_photo.js" defer></' + 'script><script src="figs3_tech.js" defer></' + 'script><script src="extra.js" defer></' + 'script><script src="clark.js" defer></' + 'script><script src="clark_figs.js" defer></' + 'script><script src="summ.js" defer></' + 'script>';
function inject(res, req) {
  if (!res || !res.ok || req.mode !== "navigate") return Promise.resolve(res);
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return Promise.resolve(res);
  const h = res.headers;
  return res.text().then((html) => {
    const out = html.includes("figs2.js") ? html : (html.includes("</body>") ? html.replace("</body>", TAG + "</body>") : html + TAG);
    const out2 = out.includes("summ.js") ? out : out.replace("</body>", '<script src="summ.js" defer></' + 'script></body>');
    const out25 = out2.includes("sim.js") ? out2 : (out2.includes("</body>") ? out2.replace("</body>", '<script src="sim.js" defer></' + 'script></body>') : out2 + '<script src="sim.js" defer></' + 'script>');
  const out3 = out25.includes("hk-credit") ? out25 : (out25.includes("</body>") ? out25.replace("</body>", CREDIT + "</body>") : out25 + CREDIT);
    // hide the "online" status text (keep offline warning) — patch applied to served HTML
    const out4 = out3.split("${navigator.onLine?'online':'offline'}").join("${navigator.onLine?'':'offline'}").split('el.textContent=on?"online":"offline"').join('el.textContent=on?"":"offline"');
    return new Response(out4, { status: res.status, statusText: res.statusText, headers: h });
  });
}
// network first (fresh content when online), cache fallback (works offline)
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const sameOrigin = new URL(e.request.url).origin === location.origin;
  e.respondWith(fetch(e.request, sameOrigin ? { cache: "no-store" } : {}).then((res) => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return inject(res, e.request);
  }).catch(() => caches.match(e.request,{ignoreSearch:true}).then((hit) => inject(hit, e.request)).then((r) => r || caches.match("./").then((h) => inject(h, e.request)))));
});
