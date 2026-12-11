const CACHE = "finaldance-v1";
const CORE = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "favicon-32.png", "icon-quiz-192.png"];
const REST = ["./", "index.html", "manifest.webmanifest", "figs.js", "sc.js", "sim.js", "stickers.js", "stickers-all-1.js", "stickers-all-2.js", "extra.js", "figs2.js", "figs3_np.js", "figs3_photo.js", "figs3_tech.js", "clark.js", "clark_figs.js", "summ.js", "figs_gen1.js", "figs_gen2.js", "figs_gen3.js", "figs_gen4.js", "figs_gen5.js", "figs_gen6.js", "figs_gen7.js", "figs_gen8.js", "figs_gen9.js", "figs_gen10.js", "figs_gen11.js", "figs_gen12.js", "figs_gen13.js", "figs_gen14.js", "figs_gen15.js", "figs_gen16.js", "figs_gen17.js", "figs_gen18.js", "figs_gen19.js", "figs_gen20.js", "figs_gen21.js", "figs_gen22.js", "figs_gen23.js", "figs_gen24.js", "figs_gen25.js", "figs_gen26.js", "figs_gen27.js", "figs_gen28.js", "figs_gen29.js", "figs_gen30.js", "figs_gen31.js", "figs_gen32.js", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "favicon-32.png", "icon-quiz-192.png"].filter(a => !CORE.includes(a));
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE.map(a=>new Request(a,{cache:"reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && (k.startsWith("my3go-") || k.startsWith("finaldance-"))).map((k) => caches.delete(k)))).then(() => self.clients.claim()).then(() => caches.open(CACHE).then((c) => c.addAll(REST.map(a=>new Request(a,{cache:"reload"})))).catch(() => {})));
});
// inject the extra.js loader into served HTML (no index.html edit needed)
const CREDIT = '<div id="hk-credit" style="position:fixed;bottom:3px;left:0;right:0;text-align:center;font-size:10px;font-family:system-ui,sans-serif;opacity:.45;pointer-events:none;z-index:99999;direction:ltr;line-height:1.4">Designed by R.t:Hassan kmal</div>';
const TAG = '<script src="figs2.js" defer></' + 'script><script src="figs3_np.js" defer></' + 'script><script src="figs3_photo.js" defer></' + 'script><script src="figs3_tech.js" defer></' + 'script><script src="extra.js" defer></' + 'script><script src="clark.js" defer></' + 'script><script src="clark_figs.js" defer></' + 'script><script src="summ.js" defer></' + 'script>';
const GENTAG = '<script src="figs_gen1.js" defer></' + 'script><script src="figs_gen2.js" defer></' + 'script><script src="figs_gen3.js" defer></' + 'script><script src="figs_gen4.js" defer></' + 'script><script src="figs_gen5.js" defer></' + 'script><script src="figs_gen6.js" defer></' + 'script><script src="figs_gen7.js" defer></' + 'script><script src="figs_gen8.js" defer></' + 'script><script src="figs_gen9.js" defer></' + 'script><script src="figs_gen10.js" defer></' + 'script><script src="figs_gen11.js" defer></' + 'script><script src="figs_gen12.js" defer></' + 'script>' + '<script src="figs_gen13.js" defer></' + 'script><script src="figs_gen14.js" defer></' + 'script><script src="figs_gen15.js" defer></' + 'script><script src="figs_gen16.js" defer></' + 'script><script src="figs_gen17.js" defer></' + 'script><script src="figs_gen18.js" defer></' + 'script><script src="figs_gen19.js" defer></' + 'script><script src="figs_gen20.js" defer></' + 'script><script src="figs_gen21.js" defer></' + 'script><script src="figs_gen22.js" defer></' + 'script><script src="figs_gen23.js" defer></' + 'script><script src="figs_gen24.js" defer></' + 'script><script src="figs_gen25.js" defer></' + 'script><script src="figs_gen26.js" defer></' + 'script><script src="figs_gen27.js" defer></' + 'script><script src="figs_gen28.js" defer></' + 'script><script src="figs_gen29.js" defer></' + 'script><script src="figs_gen30.js" defer></' + 'script><script src="figs_gen31.js" defer></' + 'script><script src="figs_gen32.js" defer></' + 'script>';
const BOOT = '<script src="s8boot-v3.js" defer></' + 'script>';
const SWFIX = '<script>if("serviceWorker" in navigator&&location.protocol==="https:"){navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(function(r){if(r)r.update()}).catch(function(){})}</' + 'script>';
const FIXSTYLE = '<style>.pic{padding-top:36px}.pic .vexp{top:0;right:10px}.trfade{opacity:.55;font-size:.92em}</style>';
function inject(res, req) {
  if (!res || !res.ok || req.mode !== "navigate") return Promise.resolve(res);
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return Promise.resolve(res);
  const h = res.headers;
  return res.text().then((html) => {
    const out = html.includes("figs2.js") ? html : (html.includes("</body>") ? html.replace("</body>", TAG + "</body>") : html + TAG);
    const out2 = out.includes("summ.js") ? out : out.replace("</body>", '<script src="summ.js" defer></' + 'script></body>');
  const out3 = out2.includes("hk-credit") ? out2 : (out2.includes("</body>") ? out2.replace("</body>", CREDIT + "</body>") : out2 + CREDIT);
    // hide the "online" status text (keep offline warning) — patch applied to served HTML
    const out4 = out3.split("${navigator.onLine?'online':'offline'}").join("${navigator.onLine?'':'offline'}").split('el.textContent=on?"online":"offline"').join('el.textContent=on?"":"offline"');
    // gen scripts must execute AFTER figs2/figs3 (they override FIGDATA keys); index.html puts those scripts after </html>, so inject after clark_figs.js tag
    const out5 = out4.includes("figs_gen1.js") ? out4 :
      (out4.includes("clark_figs.js") ?
        out4.replace(/(<script src="clark_figs\.js[^"]*" defer><\/script>)/, FIXSTYLE + "$1" + GENTAG) :
        (out4.includes("</body>") ? out4.replace("</body>", FIXSTYLE + GENTAG + "</body>") : out4 + FIXSTYLE + GENTAG));
    const out6 = out5.includes("updateViaCache") ? out5 : (out5.includes("</body>") ? out5.replace("</body>", SWFIX + "</body>") : out5 + SWFIX);
    const out7 = out6.includes("s8boot-v3.js") ? out6 : (out6.includes("</body>") ? out6.replace("</body>", BOOT + "</body>") : out6 + BOOT);
    return new Response(out7, { status: res.status, statusText: res.statusText, headers: h });
  });
}
// network first (fresh content when online), cache fallback (works offline)
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  // Only our own files are cached or served from cache. A cross-origin request (translation,
  // pronunciation, any API) is network only: if it fails it must fail, never be answered with a
  // cached response for a different query or with the app page.
  if (url.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: "no-store" }).then((res) => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return inject(res, e.request);
  }).catch(() => caches.match(e.request).then((hit) => inject(hit, e.request)).then((r) => {
    if (r) return r;
    if (e.request.mode === "navigate") return caches.match("./").then((h) => inject(h, e.request));
    return Response.error();
  })));
});
