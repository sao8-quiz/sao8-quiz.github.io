/* キャラなし版の地図クイズ用タイトル画面（夜の日本・ボタンはディープちゃん版と同じ形）。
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
    "#plainTitle .pt-map{position:absolute;left:21%;top:20.5%;width:58%;height:auto;opacity:.92;pointer-events:none}" +
    "#plainTitle .pt-map path,#plainTitle .pt-map polygon{fill:#7fd0a8!important;stroke:#0f1a4a!important;stroke-width:.8!important;opacity:1!important}" +
    "#plainTitle .pt-map .pt-hl{fill:#e0453a!important}" +
    "#plainTitle .pt-map text,#plainTitle .pt-map image,#plainTitle .pt-map circle{display:none}" +
    "#plainTitle .pt-t1{position:absolute;top:8.5%;left:0;right:0;text-align:center;color:#fff;font-weight:900;font-size:11.5cqw;letter-spacing:.03em;text-shadow:0 .6cqw 0 #0007;line-height:1.1}" +
    "#plainTitle .pt-t2{position:absolute;top:16%;left:0;right:0;text-align:center;color:#ffd36e;font-weight:800;font-size:4.4cqw}" +
    "#plainTitle .pt-menu{position:absolute;z-index:3;left:50%;transform:translateX(-50%);width:min(84%,360px);top:53%;display:grid;grid-template-columns:1fr 1fr;gap:min(1.6cqw,10px)}" +
    "#plainTitle .pt-b{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.4cqw;box-sizing:border-box;min-height:12cqw;padding:2cqw 1cqw;border-radius:2.4cqw;border:1px solid #d9b25f;background:linear-gradient(#21386f,#0f2d5c 55%,#0b2350);color:#fff3dc;font:800 4.3cqw/1.15 system-ui,'Hiragino Sans','Noto Sans JP',sans-serif;text-decoration:none;text-align:center;cursor:pointer;box-shadow:inset 0 .3cqw 0 #ffffff26,0 .8cqw 1.8cqw #0006}" +
    "#plainTitle .pt-b small{font-size:3.4cqw;font-weight:700;opacity:.95}" +
    "#plainTitle .pt-wide{grid-column:1/-1}" +
    "#plainTitle .pt-big{min-height:17cqw;font-size:6.2cqw}" +
    "#plainTitle .pt-menu .pt-b{min-height:min(11.7cqw,66px);padding:min(1.4cqw,8px) 1cqw;font-size:min(4cqw,20px);border-radius:min(1.6cqw,7px)}" +
    "#plainTitle .pt-menu .pt-big{min-height:min(15.8cqw,110px);font-size:min(5.6cqw,30px)}" +
    "#plainTitle .pt-menu small{font-size:min(3.2cqw,17px)}" +
    "#plainTitle .pt-buy{background:linear-gradient(#e8c67a,#c99a3e 55%,#a87a28);color:#3a2400;border-color:#ffe3a0}" +
    "#plainTitle .pt-buy small{color:#3a2400}" +
    "#plainTitle .pt-lang{position:absolute;top:2.4%;right:3.5%;z-index:2;padding:min(1.4cqw,5px) min(3.4cqw,14px);border-radius:999px;background:#ffffff22;color:#fff;border:1px solid #ffd36e;font-weight:800;font-size:min(3.6cqw,17px);text-decoration:none}" +
    "#plainTitle .pt-badge{position:absolute;top:2.4%;left:3.5%;z-index:2;padding:min(1.4cqw,5px) min(3.4cqw,14px);border-radius:999px;background:#2e7d5b;color:#fff;font-weight:800;font-size:3.4cqw}" +
    "#plainTitle .pt-panel{position:absolute;left:5%;right:5%;top:6%;bottom:6%;z-index:5;overflow:auto;padding:5cqw 5cqw 6cqw;border-radius:3cqw;border:1px solid #d9b25f;background:#0d1b46;color:#fff3dc;font-size:3.7cqw;line-height:1.6;box-shadow:0 2cqw 6cqw #000a}" +
    "#plainTitle .pt-about summary{list-style:none}#plainTitle .pt-about summary::-webkit-details-marker{display:none}" +
    "#plainTitle .pt-about[open] summary span span{display:inline-block;transform:rotate(-90deg)}" +
    "#plainTitle .pt-about .pt-panel{top:auto;bottom:min(13.3cqw,76px);left:50%;transform:translateX(-50%);right:auto;width:90cqw;box-sizing:border-box;max-height:calc(47dvh + min(54cqw,360px));font-size:min(4cqw,24px)}" +
    "#plainTitle .pt-about .pt-panel{display:flex;flex-direction:column;height:calc(47dvh + min(54cqw,360px));padding:0;overflow:hidden}" +
    "#plainTitle .pt-about .pt-close{position:absolute;right:5cqw;top:5cqw;z-index:1}" +
    "#plainTitle .pt-reading{flex:1;overflow:auto;padding:4cqw 5cqw;overscroll-behavior:contain}" +
    "html[lang=en] #plainTitle .pt-reading{line-height:1.42}" +
    "#plainTitle .pt-reading h2{padding-right:7cqw;line-height:1.3;font-size:4.9cqw}" +
    "#plainTitle .pt-pages{display:flex;align-items:center;justify-content:space-between;padding:2cqw 5cqw;border-top:1px solid #d9b25f75;color:#ffdb83;font-weight:bold}" +
    "#plainTitle .pt-pages button{padding:1.6cqw 3cqw;min-width:23cqw;border-radius:1.5cqw;border:1px solid #d9b25f;background:#19366d;color:#fff3dc;font:inherit;cursor:pointer}" +
    "#plainTitle .pt-pages button:disabled{opacity:.45;cursor:default}" +
    "#plainTitle .pt-about p{margin:1.2cqw 0 0}#plainTitle .pt-about strong{color:#ffdb83;white-space:nowrap}" +
    "#plainTitle .pt-panel[hidden]{display:none}" +
    "#plainTitle .pt-panel h2{margin:0 0 2cqw;font-size:5.4cqw;color:#ffd36e}#plainTitle .pt-panel h3{margin:4cqw 0 1cqw;font-size:4.3cqw;color:#ffd36e}" +
    "#plainTitle .pt-panel ul,#plainTitle .pt-panel ol{margin:0;padding-left:5cqw}#plainTitle .pt-panel li{margin:.8cqw 0}" +
    "#plainTitle .pt-panel [hidden]{display:none}#plainTitle .pt-panel .pt-b{width:100%;margin-top:2cqw}" +
    "#plainTitle .pt-panel a{color:#ffdb83;font-weight:bold}#plainTitle .pt-url{width:100%;box-sizing:border-box;font-size:16px}" +
    "#plainTitle .pt-feedback,#plainTitle .pt-msg{margin:1cqw 0;color:#9fe0c0;font-weight:700}" +
    "#plainTitle .pt-close{position:sticky;top:0;float:right;margin:-2cqw -2cqw 0 0;width:8cqw;height:8cqw;border-radius:50%;border:1px solid #d9b25f;background:#21386f;color:#fff;font-size:4.6cqw;cursor:pointer}" +
    "#plainTitle.pt-hide{opacity:0;pointer-events:none;transition:opacity .35s}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var bg = '<svg class="pt-bg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<g fill="#fff"><circle cx="40" cy="60" r="1.6"/><circle cx="120" cy="34" r="1.2"/><circle cx="300" cy="150" r="1.5"/><circle cx="358" cy="300" r="1.2"/><circle cx="40" cy="250" r="1.3"/><circle cx="210" cy="24" r="1"/><circle cx="24" cy="160" r="1"/><circle cx="60" cy="380" r="1"/></g>' +
    '<path d="M356 196a20 20 0 1 0 17 31a15 15 0 1 1-17-31z" fill="#ffe9a8"/>' +
    '<path d="M40 844L140 690L240 844Z" fill="#3b3b7a"/><path d="M116 727L140 690L164 727L152 720L140 732L128 720Z" fill="#fff"/>' +
    '<g fill="#191a40"><rect x="292" y="740" width="66" height="104"/><rect x="284" y="730" width="82" height="12"/><rect x="298" y="700" width="54" height="30"/><rect x="290" y="692" width="70" height="10"/><rect x="304" y="664" width="42" height="28"/><rect x="298" y="656" width="54" height="10"/><rect x="322" y="626" width="6" height="30"/></g>' +
    '<g fill="#d2333a"><rect x="16" y="762" width="86" height="9"/><rect x="10" y="752" width="98" height="10" rx="4"/><rect x="27" y="771" width="9" height="73"/><rect x="82" y="771" width="9" height="73"/></g>' +
    '</svg>';
  var A = ' <span aria-hidden="true">▶</span>';
  var el = document.createElement("div"); el.id = "plainTitle"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", C.title);
  el.innerHTML = '<div class="pt-stage">' + bg +
    '<svg class="pt-map" aria-hidden="true"></svg>' +
    (full ? '<span class="pt-badge">' + C.fullBadge + '</span>' : '') +
    '<a class="pt-lang" href="' + C.langUrl + '" hreflang="' + C.langCode + '" lang="' + C.langCode + '">🌐 ' + C.langLabel + '</a>' +
    '<div class="pt-t1">' + C.title + '</div><div class="pt-t2">' + C.sub + '</div>' +
    '<div class="pt-menu">' +
      '<button type="button" class="pt-b pt-wide pt-big pt-start">' + C.start + '<small>' + C.startSub + '</small></button>' +
      '<button type="button" class="pt-b pt-wide pt-big pt-fresh">' + C.fresh + '<small>' + C.freshSub + '</small></button>' +
      (full ? '' : '<a class="pt-b pt-buy" href="' + C.buyUrl + '" target="_blank" rel="noopener"><span>' + C.buy + A + '</span><small>' + C.price + '</small></a>') +
      '<button type="button" class="pt-b pt-help"><span>' + C.help + A + '</span></button>' +
      '<button type="button" class="pt-b pt-inst' + (full ? '' : ' pt-wide') + '"><span>' + C.install + A + '</span></button>' +
      (C.aboutHtml ? '<details class="pt-wide pt-about"><summary class="pt-b"><span>' + C.about + ' <span aria-hidden="true">▶︎</span>' + '</span></summary>' +
        '<section class="pt-panel" tabindex="0" aria-label="' + C.about + '"><button type="button" class="pt-close" aria-label="' + C.close + '">×</button>' +
        C.aboutHtml + '</section></details>' : '') +
    '</div>' +
    '<section class="pt-panel" hidden></section>' +
    '</div>';

  function hide() { el.classList.add("pt-hide"); setTimeout(function () { el.remove(); }, 400); }
  function panel(html) {
    var p = el.querySelector(".pt-stage > .pt-panel");
    p.innerHTML = '<button type="button" class="pt-close" aria-label="' + C.close + '">×</button>' + html;
    p.hidden = false; p.scrollTop = 0;
    p.querySelector(".pt-close").addEventListener("click", function () { p.hidden = true; });
  }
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
    const about = el.querySelector(".pt-about");
    if (about) {
      const closeAbout = () => {
        about.open = false;
        about.querySelector("summary").focus();
      };
      about.querySelector(".pt-close").addEventListener("click", closeAbout);
      const reading = about.querySelector(".pt-reading");
      const pages = reading.querySelectorAll("article");
      const [prev, next] = about.querySelectorAll(".pt-pages button");
      let current = 0;
      function showPage(index) {
        current = index;
        pages.forEach((page, i) => { page.hidden = i !== current; });
        prev.disabled = current === 0;
        next.disabled = current === pages.length - 1;
        about.querySelector(".pt-pages span").textContent = (current + 1) + " / " + pages.length;
        reading.scrollTop = 0;
      }
      prev.onclick = () => showPage(current - 1);
      next.onclick = () => showPage(current + 1);
      about.addEventListener("toggle", () => {
        if (about.open) showPage(0);
      });
      el.addEventListener("keydown", event => {
        if (about.open && event.key === "Escape") closeAbout();
      });
      el.addEventListener("click", event => {
        if (!about.contains(event.target)) about.open = false;
      });
    }
    el.querySelector(".pt-start").addEventListener("click", hide);
    el.querySelector(".pt-fresh").addEventListener("click", function () {
      if (!confirm(C.freshConfirm)) return;
      try { if (typeof window[C.freshFn] === "function") window[C.freshFn](); } catch (e) {}
      hide();
    });
    el.querySelector(".pt-help").addEventListener("click", function () { panel(C.helpHtml); });
    el.querySelector(".pt-inst").addEventListener("click", function () {
      panel('<h2>' + C.installTitle + '</h2>' + C.installHtml);
      window.setupPlainInstall(el.querySelector(".pt-stage > .pt-panel"));
    });
    var n = 0; (function tryCopy() { if (!copyMap() && n++ < 30) setTimeout(tryCopy, 150); })();
    var b = el.querySelector(".pt-buy");
    if (b) b.addEventListener("click", function () { try { if (window.gtag) gtag("event", "trial_title_buy"); } catch (e) {} });
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
