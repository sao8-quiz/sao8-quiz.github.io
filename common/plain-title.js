/* キャラなし版の地図クイズ用タイトル画面（夜の日本）。
   ページ側で window.PLAIN_TITLE = {...} を決めてから読み込む。
   ?play=1 で来たときはタイトルを出さない（言語切り替えでプレイ画面に戻る用）。 */
(function () {
  var C = window.PLAIN_TITLE; if (!C) return;
  try {
    if (/[?&]play=1(&|$)/.test(location.search)) {
      history.replaceState(null, "", location.pathname + location.search.replace(/([?&])play=1(&|$)/, "$1").replace(/[?&]$/, "") + location.hash);
      return;
    }
  } catch (e) {}
  var full = false;
  try { (C.unlockKeys || []).forEach(function (k) { if (localStorage.getItem(k[0]) === k[1]) full = true; }); } catch (e) {}

  var css = "#plainTitle{position:fixed;inset:0;z-index:9999;display:flex;justify-content:center;background:#0b1236;font-family:system-ui,'Hiragino Sans','Noto Sans JP',sans-serif;overflow:hidden}" +
    "#plainTitle .pt-stage{position:relative;width:min(100vw,56dvh);height:100%;max-height:100dvh;container-type:inline-size;overflow:hidden;background:linear-gradient(#0f1a4a,#24246a 50%,#8f3f6e 82%,#f08a5d)}" +
    "#plainTitle svg.pt-bg{position:absolute;inset:0;width:100%;height:100%}" +
    "#plainTitle .pt-map{position:absolute;left:17%;top:22%;width:66%;height:auto;opacity:.92;pointer-events:none}" +
    "#plainTitle .pt-map path,#plainTitle .pt-map polygon{fill:#7fd0a8!important;stroke:#0f1a4a!important;stroke-width:.8!important;opacity:1!important}" +
    "#plainTitle .pt-map .pt-hl{fill:#e0453a!important}" +
    "#plainTitle .pt-map text,#plainTitle .pt-map image,#plainTitle .pt-map circle{display:none}" +
    "#plainTitle .pt-t1{position:absolute;top:11%;left:0;right:0;text-align:center;color:#fff;font-weight:900;font-size:11.5cqw;letter-spacing:.03em;text-shadow:0 .6cqw 0 #0007;line-height:1.1}" +
    "#plainTitle .pt-t2{position:absolute;top:19.5%;left:0;right:0;text-align:center;color:#ffd36e;font-weight:800;font-size:4.4cqw}" +
    "#plainTitle .pt-menu{position:absolute;left:11%;right:11%;top:52%;display:flex;flex-direction:column;gap:2.4cqw}" +
    "#plainTitle .pt-start{border:0;border-radius:3.6cqw;padding:3.4cqw 0;background:linear-gradient(#ffcf5a,#f0a23a);color:#3a2200;font-weight:900;font-size:5.6cqw;cursor:pointer;box-shadow:0 1cqw 2.4cqw #0006}" +
    "#plainTitle .pt-start small{display:block;font-size:3.2cqw;font-weight:700;opacity:.8;margin-top:.6cqw}" +
    "#plainTitle .pt-row{display:flex;gap:2.4cqw}" +
    "#plainTitle .pt-sub{flex:1;display:flex;align-items:center;justify-content:center;flex-direction:column;border-radius:3cqw;padding:2.6cqw 0;background:#ffffff1f;color:#fff;border:1px solid #ffffff66;font-weight:800;font-size:3.9cqw;text-decoration:none;text-align:center;cursor:pointer}" +
    "#plainTitle .pt-sub.buy{background:#1e2c6ecc;border-color:#ffd36e}" +
    "#plainTitle .pt-sub small{font-size:3cqw;color:#ffd36e}" +
    "#plainTitle .pt-lang{position:absolute;top:2.4%;right:3.5%;z-index:2;padding:1.4cqw 3.4cqw;border-radius:999px;background:#ffffff22;color:#fff;border:1px solid #ffd36e;font-weight:800;font-size:3.6cqw;text-decoration:none}" +
    "#plainTitle .pt-badge{position:absolute;top:2.4%;left:3.5%;z-index:2;padding:1.4cqw 3.4cqw;border-radius:999px;background:#2e7d5b;color:#fff;font-weight:800;font-size:3.4cqw}" +
    "#plainTitle.pt-hide{opacity:0;pointer-events:none;transition:opacity .35s}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var bg = '<svg class="pt-bg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<g fill="#fff"><circle cx="40" cy="60" r="1.6"/><circle cx="120" cy="34" r="1.2"/><circle cx="300" cy="150" r="1.5"/><circle cx="358" cy="230" r="1.2"/><circle cx="60" cy="250" r="1.3"/><circle cx="210" cy="24" r="1"/><circle cx="24" cy="160" r="1"/><circle cx="250" cy="200" r="1"/></g>' +
    '<path d="M356 214a20 20 0 1 0 17 31a15 15 0 1 1-17-31z" fill="#ffe9a8"/>' +
    '<g fill="#ff9bb3"><circle cx="350" cy="330" r="5"/><circle cx="368" cy="350" r="5"/><circle cx="384" cy="366" r="5"/></g>' +
    '<path d="M40 844L140 690L240 844Z" fill="#3b3b7a"/><path d="M116 727L140 690L164 727L152 720L140 732L128 720Z" fill="#fff"/>' +
    '<g fill="#191a40"><rect x="292" y="740" width="66" height="104"/><rect x="284" y="730" width="82" height="12"/><rect x="298" y="700" width="54" height="30"/><rect x="290" y="692" width="70" height="10"/><rect x="304" y="664" width="42" height="28"/><rect x="298" y="656" width="54" height="10"/><rect x="322" y="626" width="6" height="30"/></g>' +
    '<g fill="#d2333a"><rect x="16" y="762" width="86" height="9"/><rect x="10" y="752" width="98" height="10" rx="4"/><rect x="27" y="771" width="9" height="73"/><rect x="82" y="771" width="9" height="73"/></g>' +
    '</svg>';
  var el = document.createElement("div"); el.id = "plainTitle"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", C.title);
  el.innerHTML = '<div class="pt-stage">' + bg +
    '<svg class="pt-map" aria-hidden="true"></svg>' +
    (full ? '<span class="pt-badge">' + C.fullBadge + '</span>' : '') +
    '<a class="pt-lang" href="' + C.langUrl + '" hreflang="' + C.langCode + '" lang="' + C.langCode + '">🌐 ' + C.langLabel + '</a>' +
    '<div class="pt-t1">' + C.title + '</div><div class="pt-t2">' + C.sub + '</div>' +
    '<div class="pt-menu"><button type="button" class="pt-start">' + C.start + '<small>' + C.startSub + '</small></button>' +
    '<div class="pt-row">' + (full ? '' : '<a class="pt-sub buy" href="' + C.buyUrl + '" target="_blank" rel="noopener">' + C.buy + '<small>' + C.price + '</small></a>') +
    (C.othersUrl ? '<a class="pt-sub" href="' + C.othersUrl + '">' + C.others + '</a>' : '') + '</div></div></div>';

  function hide() { el.classList.add("pt-hide"); setTimeout(function () { el.remove(); }, 400); }
  function copyMap() {
    var src = document.getElementById(C.mapId || "mapZoomLayer"), svg = document.getElementById(C.mapSvgId || "jpmap"), dst = el.querySelector(".pt-map");
    if (!src || !svg || !dst || !src.querySelector("path")) return false;
    dst.setAttribute("viewBox", C.mapViewBox || svg.getAttribute("viewBox") || "0 0 1000 1000");
    var g = src.cloneNode(true); g.removeAttribute("id"); g.removeAttribute("transform");
    var hl = C.highlight ? g.querySelector("#" + C.highlight) : null;
    g.querySelectorAll("*").forEach(function (n) { n.removeAttribute("id"); n.removeAttribute("class"); n.removeAttribute("style"); n.removeAttribute("filter"); });
    if (hl) { hl.setAttribute("class", "pt-hl"); if (hl.tagName.toLowerCase() === "g") hl.querySelectorAll("*").forEach(function (n) { n.setAttribute("class", "pt-hl"); }); }
    dst.appendChild(g); return true;
  }
  function mount() {
    document.body.appendChild(el);
    el.querySelector(".pt-start").addEventListener("click", hide);
    var n = 0; (function tryCopy() { if (!copyMap() && n++ < 30) setTimeout(tryCopy, 150); })();
    try { if (window.gtag) el.querySelector(".pt-sub.buy") && el.querySelector(".pt-sub.buy").addEventListener("click", function () { gtag("event", "trial_title_buy"); }); } catch (e) {}
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
