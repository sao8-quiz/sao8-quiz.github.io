/* タイトル画面の「ゲームスタート」を大きくして、赤く光らせる（押しやすくするため）。
   キャラ版4作品（日英）共通。ボタンの高さを測って1.3倍にする。 */
(function () {
  var IDS = ["sanaStart", "museStart", "rockStart", "deepStart"];
  var css = ".sg-start{animation:sgBlink 2.2s ease-in-out infinite}" +
    "@keyframes sgBlink{0%,100%{box-shadow:inset 0 0 0 300px rgba(235,60,40,0),0 0 0 0 rgba(235,60,40,0)}50%{box-shadow:inset 0 0 0 300px rgba(235,60,40,.30),0 0 18px 6px rgba(235,60,40,.75)}}" +
    "@media (prefers-reduced-motion:reduce){.sg-start{animation:none;box-shadow:inset 0 0 0 300px rgba(235,60,40,.2),0 0 12px 3px rgba(235,60,40,.6)}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  function grow() {
    IDS.forEach(function (id) {
      var b = document.getElementById(id); if (!b) return;
      b.classList.add("sg-start");
      b.style.minHeight = ""; b.style.fontSize = ""; if (b.parentElement) b.parentElement.style.removeProperty("grid-template-rows");
      var m = b.parentElement, mc = getComputedStyle(m);
      var fs = parseFloat(getComputedStyle(b).fontSize) || 14;
      var vis = [].filter.call(m.children, function (c) { return c.offsetParent !== null; });
      var fr0 = b.nextElementSibling; if (fr0) { var sp0 = fr0.querySelector("span"); if (sp0 && /最初から/.test(sp0.textContent)) { sp0.style.fontSize = ""; sp0.style.whiteSpace = "nowrap"; var f1 = parseFloat(getComputedStyle(sp0).fontSize) || 16; sp0.style.fontSize = (f1 * 0.82).toFixed(2) + "px"; } }
      if (mc.position === "absolute" && mc.display === "grid" && vis.length === 2) {
        // メニューの高さが決まっている版（サナ・ミュー・ロック）：上の段を広く、下の段を狭くする
        m.style.setProperty("grid-template-rows", "1.45fr 1fr", "important");
      } else if (id === "deepStart" && mc.display === "grid") {
        // ディープ版：1段目（ゲームスタート）を広く、2段目を少し狭くする
        m.style.setProperty("grid-template-rows", "1.9fr 1.3fr repeat(4,1fr)", "important");
      } else {
      }
      b.style.fontSize = (fs * 1.15).toFixed(2) + "px";
    });
  }
  function run() { grow(); setTimeout(grow, 600); }
  if (document.readyState === "complete") run(); else window.addEventListener("load", run);
  var t; window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(grow, 200); });
})();

/* The character editions all include this entry point after the map. */
(function () {
  const source = document.currentScript;
  if (!source || !document.querySelector('#sanaStart,#museStart,#rockStart,#deepStart') ||
      !document.getElementById('mapZoomLayer')) return;
  const script = document.createElement('script');
  script.src = new URL('japan-map-gestures.js?v=character2',source.src).href;
  script.dataset.characterMap = '1';
  document.head.appendChild(script);
})();


/* Result-share enhancements for the four character editions in Japanese and English. */
(function () {
  const source = document.currentScript;
  if (!source || !document.getElementById("completeCard") || !document.querySelector("#sanaStart,#museStart,#rockStart,#deepStart")) return;
  const script = document.createElement("script");
  script.src = new URL(document.getElementById("deepStart") ? "character-clear-share.js?v=8" : document.getElementById("sanaStart") ? "character-clear-share.js?v=7" : document.getElementById("museStart") ? "character-clear-share.js?v=6" : document.getElementById("rockStart") ? "character-clear-share.js?v=5" : "character-clear-share.js?v=4", source.src).href;
  document.head.appendChild(script);
})();
