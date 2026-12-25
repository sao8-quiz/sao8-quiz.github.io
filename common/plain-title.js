/* キャラなし版の地図クイズ用タイトル画面。
   ページ側で window.PLAIN_TITLE = {...} を決めてから読み込む。
   ?play=1 で来たときはタイトルを出さない（言語切り替えでプレイ画面に戻る用）。 */
(function () {
  var C = window.PLAIN_TITLE; if (!C) return;
  let skipTitle = false;
  try {
    if (/[?&]play=1(&|$)/.test(location.search)) {
      history.replaceState(null, "", location.pathname + location.search.replace(/([?&])play=1(&|$)/, "$1").replace(/[?&]$/, "") + location.hash);
      skipTitle = true;
    }
  } catch (e) {}
  var full = false;
  try { (C.unlockKeys || []).forEach(function (k) { if (localStorage.getItem(k[0]) === k[1]) full = true; }); } catch (e) {}

  var css = "#plainTitle{position:fixed;inset:0;z-index:9999;display:flex;justify-content:center;background:#183753;font-family:system-ui,'Hiragino Sans','Noto Sans JP',sans-serif;overflow:hidden}" +
    "#plainTitle .pt-stage{position:relative;width:min(100vw,56dvh);height:100%;max-height:100dvh;container-type:inline-size;overflow:hidden;background:linear-gradient(#fffbed 6%,#e5f5f3 36%,#fff9e6 77%)}" +
    "#plainTitle svg.pt-bg{position:absolute;inset:0;width:100%;height:100%}" +
    "#plainTitle .pt-map{position:absolute;left:50%;top:35%;transform:translate(-50%,-50%);width: min(61cqw,30dvh);aspect-ratio:1;filter:drop-shadow(0 .55cqw 0 #176c7e);pointer-events:none}" +
    "#plainTitle .pt-map path,#plainTitle .pt-map polygon{fill:#28b2a0!important;stroke:#fafcf2!important;stroke-width:2.1!important;opacity:1!important}" +
    "@property --pthl{syntax:'<color>';inherits:false;initial-value:#ef5141}" +
    "#plainTitle .pt-map .pt-hl{fill:var(--pthl,#ef5141)!important;animation:ptHlBlink 3.4s ease-in-out infinite}" +
    "@keyframes ptHlBlink{0%,14%,86%,100%{--pthl:#28b2a0}45%,60%{--pthl:#ef5141}}" +
    "@media (prefers-reduced-motion:reduce){#plainTitle .pt-map .pt-hl{animation:none}}" +
    "#plainTitle .pt-map text,#plainTitle .pt-map image,#plainTitle .pt-map circle{display:none}" +
    `#plainTitle .pt-heading{position:absolute;top:13%;transform:translateY(-50%);left:0;right:0;text-align:center;line-height:1.12;font-weight:950;white-space:nowrap}
    #plainTitle .pt-t1{font-size:6.65cqw;color:#12686e;letter-spacing:.035em}
    #plainTitle .pt-t2{font-size:11cqw;color:#102f55;text-shadow:0 .5cqw 0 #fff,0 .85cqw 0 #c4ddd7}
    #plainTitle .pt-t2::before,#plainTitle .pt-t2::after{content:"";display:inline-block;vertical-align:middle;width:2cqw;height:2cqw;transform:rotate(45deg);background:#e5a22c;margin:0 4cqw}
    html[lang=en] #plainTitle .pt-t1{font-size:6cqw;letter-spacing:.015em}` +
    "#plainTitle .pt-menu{position:absolute;z-index:3;left:50%;transform:translateX(-50%);width:min(74%,360px);--menu-top:51.5dvh;top:var(--menu-top);display:grid;grid-template-columns:1fr 1fr;gap:min(1.6cqw,10px)}" +
    "#plainTitle .pt-b{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.4cqw;box-sizing:border-box;min-height:12cqw;padding:2cqw 1cqw;border-radius:2.4cqw;border:1px solid #d9b25f;background:linear-gradient(#21386f,#0f2d5c 55%,#0b2350);color:#fff3dc;font:800 4.3cqw/1.15 system-ui,'Hiragino Sans','Noto Sans JP',sans-serif;text-decoration:none;text-align:center;cursor:pointer;box-shadow:inset 0 .3cqw 0 #ffffff26,0 .8cqw 1.8cqw #0006}" +
    "#plainTitle .pt-b small{font-size:3.4cqw;font-weight:700;opacity:.95}" +
    "#plainTitle .pt-wide{grid-column:1/-1}" +
    "#plainTitle .pt-big{min-height:17cqw;font-size:6.2cqw}" +
    "#plainTitle .pt-menu .pt-b{min-height:min(11.7cqw,66px);padding:min(1.4cqw,8px) 1cqw;font-size:min(4cqw,20px);border-radius:min(1.6cqw,7px)}" +
    "#plainTitle .pt-menu .pt-big{min-height:min(15.8cqw,110px);font-size:min(5.6cqw,30px)}" +
    "#plainTitle .pt-menu small{font-size:min(3.2cqw,17px)}" +
    "#plainTitle .pt-buy{background:linear-gradient(#e8c67a,#c99a3e 55%,#a87a28);color:#3a2400;border-color:#ffe3a0}" +
    "#plainTitle .pt-buy small{color:#3a2400}" +
    "#plainTitle .pt-lang{position:absolute;top:2.4%;right:3.5%;z-index:2;padding:min(1.4cqw,5px) min(3.4cqw,14px);border-radius:999px;background:#fffcf4;color:#173b5f;border:1px solid #81acae;font-weight:800;font-size:min(3.6cqw,17px);text-decoration:none}" +
    "#plainTitle .pt-badge{position:absolute;top:2.4%;left:3.5%;z-index:2;padding:min(1.4cqw,5px) min(3.4cqw,14px);border-radius:999px;background:#2e7d5b;color:#fff;font-weight:800;font-size:3.4cqw}" +
    "#plainTitle .pt-panel{position:absolute;left:5%;right:5%;top:6%;bottom:6%;z-index:5;overflow:auto;padding:5cqw 5cqw 6cqw;border-radius:3cqw;border:1px solid #d9b25f;background:#0d1b46;color:#fff3dc;font-size:3.7cqw;line-height:1.6;box-shadow:0 2cqw 6cqw #000a}" +
    "#plainTitle .pt-about summary{list-style:none}#plainTitle .pt-about summary::-webkit-details-marker{display:none}" +
    "#plainTitle .pt-about[open] summary span span{display:inline-block;transform:rotate(-90deg)}" +
    `#plainTitle .pt-about .pt-panel{
      --guide-top:max(2dvh,env(safe-area-inset-top,0px));
      top:calc(var(--guide-top) - var(--menu-top));bottom:auto;
      height:calc(100dvh - var(--guide-top) - max(2dvh,env(safe-area-inset-bottom,0px)));
      left:50%;transform:translateX(-50%);right:auto;width:90cqw;box-sizing:border-box;
      display:flex;flex-direction:column;padding:0;overflow:hidden;font-size:min(4cqw,24px)
    }` +
    "#plainTitle .pt-about .pt-close{position:absolute;right:5cqw;top:5cqw;z-index:1}" +
    "#plainTitle .pt-reading{flex:1;overflow:auto;padding:4cqw 5cqw;overscroll-behavior:contain}" +
    "html[lang=en] #plainTitle .pt-reading{line-height:1.42}" +
    "#plainTitle .pt-reading h2{padding-right:7cqw;line-height:1.3;font-size:4.9cqw}" +
    "#plainTitle .pt-pages{display:flex;align-items:center;justify-content:space-between;padding:2cqw 3cqw;white-space:nowrap;font-size:min(3.8cqw,23px);border-top:1px solid #d9b25f75;color:#ffdb83;font-weight:bold}" +
    "#plainTitle .pt-pages button{padding:1.6cqw 1cqw;min-height:10cqw;min-width:17cqw;border-radius:1.5cqw;border:1px solid #d9b25f;background:#19366d;color:#fff3dc;font:inherit;cursor:pointer}" +
    "#plainTitle .pt-pages .pt-return{background:#ffdb83;color:#102d50;min-width:31cqw}" +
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
  css += `
    #plainTitle .pt-panel.pt-install-open:not([hidden]){display:flex;flex-direction:column;overflow:hidden;gap:2cqw;padding-bottom:3cqw}
    #plainTitle .pt-install-head{display:flex;align-items:center;justify-content:space-between;gap:2cqw;flex:none}
    #plainTitle .pt-install-head h2{font-size:4.7cqw;margin:0;text-align:right;line-height:1.2}
    #plainTitle .pt-install-head .pt-close{position:static;float:none;margin:0;width:auto;height:auto;min-height:44px;padding:5px 10px;border-radius:10px;background:#ffdf88;color:#153856;font-size:clamp(14px,3.6vw,16px);font-weight:800;white-space:nowrap;flex-shrink:0}
    #plainTitle .pt-install-body{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding-right:1cqw;padding-bottom:2cqw}

    #plainTitle .pt-menu .pt-about>.pt-b{font-size:min(3.65cqw,18px);padding-inline:0}
    #plainTitle .pt-region{display:block;width:100%;height:auto;margin:2cqw auto 3cqw;background:linear-gradient(#eaf9ff,#cde9f4);border-radius:2cqw;overflow:hidden}
    #plainTitle .pt-tips-guide select{margin:3cqw 14cqw 0 5cqw;padding:1.4cqw;border:1px solid #70bdbe;background:#163c60;color:white;font:inherit;border-radius:1.5cqw}
    #plainTitle .pt-tips-guide h2{padding-right:0;font-size:4.6cqw}
    #plainTitle .pt-tips-guide .pt-reading{padding-top:2.5cqw}
    #plainTitle .pt-tips-guide article:has(.pt-pairs){font-size:.94em}
    #plainTitle .pt-tips-guide article:has(.pt-pairs) h2{margin:0;padding:0}
    #plainTitle .pt-name{cursor:pointer;touch-action:manipulation;user-select:none}
    #plainTitle .pt-name:focus{outline:none}
    #plainTitle .pt-name:focus-visible rect{stroke:#16467c;stroke-width:3}
    #plainTitle .pt-map-instruction{display:flex;align-items:center;gap:2cqw}
    #plainTitle .pt-map-instruction .pt-mask{flex:none;margin:0;padding:1.8cqw 2cqw}
    #plainTitle .pt-pairs{list-style:none;padding:0;margin:2cqw 0}
    #plainTitle .pt-pairs button{display:grid;width:100%;grid-template-columns:1fr auto 1fr;text-align:left;gap:3cqw;padding:.75cqw 2cqw;border:0;border-bottom:1px solid #ffffff33;background:#ffffff09;color:inherit;cursor:pointer;font:inherit}
    #plainTitle .pt-pairs b{color:#ffdb83}
    #plainTitle .pt-mask,#plainTitle .pt-practice-link,#plainTitle .pt-practice,#plainTitle .pt-answer summary{display:block;cursor:pointer;padding:1.4cqw 3cqw;background:#17496c;border:1px solid #83c5c4;color:white;font:inherit;border-radius:1.6cqw;margin-top:2cqw;text-align:center}
    #plainTitle .pt-practice{background:#ffdb83;color:#102d50;font-weight:bold;width:100%}
    #plainTitle .pt-answer[open] summary{color:#ffdb83}
    #plainTitle .pt-panel.pt-help-open{top:max(2dvh,env(safe-area-inset-top,0px));bottom:max(2dvh,env(safe-area-inset-bottom,0px));overflow:hidden;padding-bottom:0}
    #plainTitle .pt-manual .pt-pages{margin:0 -5cqw;flex:none;margin-top:auto}
    #plainTitle .pt-menu .pt-inst{font-size:min(3.65cqw,18px);padding-inline:0;white-space:nowrap}
    #plainTitle .pt-series{position:relative}
    #plainTitle .pt-series summary{list-style:none;height:100%;touch-action:manipulation;user-select:none}
    #plainTitle .pt-series summary::-webkit-details-marker{display:none}
    #plainTitle .pt-series[open] summary span span{transform:rotate(90deg)}
    #plainTitle .pt-series[open].pt-journey summary span span{transform:rotate(-90deg)}
    #plainTitle .pt-series.pt-journey .pt-study-list,#plainTitle .pt-series:not(.pt-journey) .pt-journey-list{display:none}
    #plainTitle .pt-series nav strong{display:block;text-align:center;color:#ffda82;font-size:min(4cqw,20px)}
    #plainTitle .pt-series .pt-journey-list a{gap:2cqw;padding:1.5cqw 1cqw;font-size:min(3.5cqw,18px)}
    #plainTitle .pt-journey-list img{width:min(10cqw,48px);border-radius:50%}
    #plainTitle .pt-journey-list b{flex:1}
    #plainTitle .pt-journey-list small{display:block;color:#c5e3ff;font-size:.88em}
    #plainTitle .pt-series nav{position:absolute;bottom:calc(100% + 2cqw);right:0;z-index:2;width:min(66cqw,340px);padding:2cqw;border:1px solid #d9b25f;border-radius:3cqw;background:#0d1b46;box-shadow:0 2cqw 5cqw #0006;max-height:45dvh;overflow:auto}
    #plainTitle .pt-series.pt-wide nav{left:50%;transform:translateX(-50%)}
    #plainTitle .pt-series a{display:flex;justify-content:space-between;align-items:center;padding:3cqw 2cqw;color:#fff3dc;text-decoration:none;font-weight:bold;font-size:min(3.9cqw,19px)}
    #plainTitle .pt-series a+a{border-top:1px solid #ffffff44}
    #plainTitle .pt-series a:hover,#plainTitle .pt-series a:focus-visible{background:#19366d}
    #plainTitle .pt-help-open .pt-close{position:absolute;top:5cqw;right:5cqw}
    #plainTitle .pt-manual .pt-sections{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}
    #plainTitle .pt-manual h2{padding-right:9cqw}
    #plainTitle .pt-manual{height:100%;display:flex;flex-direction:column;font-size:clamp(13px,3.9cqw,21px);line-height:1.55}
    #plainTitle .pt-manual details{border-top:1px solid #a2c6d54d}
    #plainTitle .pt-manual summary{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer;font-weight:750;padding:.85em 0;list-style:none;color:#ffdc8a}
    #plainTitle .pt-manual summary::-webkit-details-marker{display:none}
    #plainTitle .pt-manual summary::after{content:"+";font-size:1.3em;line-height:1}
    #plainTitle .pt-manual details[open] summary::after{content:"−"}
    #plainTitle .pt-manual dl{margin:0 0 1.2em}
    #plainTitle .pt-manual dl div{position:relative;padding-left:3.6em;margin:0 0 1em}
    #plainTitle .pt-manual dt{color:#abede1;font-weight:750}
    #plainTitle .pt-manual dt span{position:absolute;left:0;top:0;width:3.8em;line-height:2.3em;text-align:center;border-radius:.6em;color:white;background:#254673;font-size:.82em;white-space:nowrap}
    #plainTitle .pt-manual dd{margin:.15em 0 0}
    #plainTitle .pt-grid{position:absolute;inset:0;background-image:linear-gradient(#33828416 1px,transparent 1px),linear-gradient(90deg,#33828416 1px,transparent 1px);background-size:6cqw 6cqw;mask-image:linear-gradient(transparent,#000 25%,#000 52%,transparent 86%)}
    #plainTitle .pt-atlas,#plainTitle .pt-land{position:absolute;left:0;width:100%;pointer-events:none}
    #plainTitle .pt-atlas{top:35%;transform:translateY(-50%)}
    #plainTitle .pt-trial{display:flex;align-items:center;gap:1.5cqw;background:#b73531;color:#fffbea;
      box-shadow:inset 0 0 0 1px #ad3529,inset 0 0 0 2px #ffda8a,0 .5cqw 0 #81322724}
    #plainTitle .pt-trial i{color:#ffe597;font-style:normal}
    #plainTitle .pt-spark path{fill:#eca51e;stroke:#fffbde;stroke-width:1;transform-origin:0 0}
    /* Match the pivot (28,47) of the 390 × 260 atlas centered at 35%. */
    #plainTitle .pt-compass{position:absolute;left:7.179%;top:calc(35% - 21.282cqw);transform:translate(-50%,-50%);
      width:max(44px,14cqw);aspect-ratio:1;cursor:pointer;touch-action:manipulation;background:transparent;border:0;padding:0;border-radius:50%}
    #plainTitle .pt-compass:focus-visible{outline:2px solid #12686e;outline-offset:2px}
    #plainTitle .pt-needle{transform-origin:0 0}
    @media (prefers-reduced-motion:no-preference){
      #plainTitle .pt-spark path{animation:atlasTwinkle 5.6s ease-in-out infinite;animation-delay:var(--delay)}
      #plainTitle .pt-needle{animation:northSettle 8s ease-in-out infinite}
      #plainTitle .pt-trial i{animation:atlasTwinkle 6s ease-in-out -2.6s infinite}
    }
    @keyframes atlasTwinkle{
      0%,30%,100%{opacity:.52;transform:scale(.68)}
      10%{opacity:1;transform:scale(1.24)}
      15%{opacity:.65;transform:scale(.85)}
      22%{opacity:1;transform:scale(1.08)}
    }
    @keyframes northSettle{
      0%,22%,100%{transform:rotate(0deg)}
      4%{transform:rotate(25deg)} 8%{transform:rotate(-17deg)}
      12%{transform:rotate(10deg)} 15%{transform:rotate(-6deg)}
      18%{transform:rotate(3deg)} 20%{transform:rotate(-1deg)}
    }
    #plainTitle .pt-land{bottom:0}
    #plainTitle .pt-index{position:absolute;top:3.3%;left:6%;display:flex;align-items:center;gap:2cqw;color:#27526c;font:bold 2.6cqw system-ui;letter-spacing:.28cqw}
    #plainTitle .pt-index i{width:4cqw;height:2.9cqw;background:radial-gradient(circle,#ed5344 26%,white 30%);border:1px solid #b6cdce}
    #plainTitle .pt-stage:has(.pt-badge) .pt-index{display:none}
    #plainTitle .pt-menu .pt-b{background:#fffef7;color:#193c60;border:1.5px solid #2c5577;box-shadow:0 3px 0 #234d6e;border-radius:min(3cqw,14px)}
    #plainTitle .pt-menu .pt-start{background:#194875;color:white;border-color:#143c60;box-shadow:0 3px 0 #082e54}
    #plainTitle .pt-menu .pt-start{position:relative;isolation:isolate;font-size:calc(min(5.6cqw,30px)*1.12);min-height:calc(min(15.8cqw,110px)*1.35);animation:ptStartPulse 6s ease-in-out infinite}
    #plainTitle .pt-menu .pt-start small{color:#fff3e8}
    #plainTitle .pt-menu .pt-fresh{font-size:calc(min(5.6cqw,30px)*.78);min-height:calc(min(15.8cqw,110px)*.85)}
    #plainTitle .pt-menu .pt-fresh small{font-size:min(2.9cqw,15px)}
    #plainTitle .pt-menu :is(.pt-row-fresh,.pt-row-blank){min-height:calc(min(15.8cqw,110px)*.85);min-width:0;padding:.25em .25em;font-size:min(3.55cqw,20px);line-height:1.15;overflow-wrap:anywhere}
    #plainTitle .pt-menu :is(.pt-row-fresh,.pt-row-blank) small{font-size:min(2.6cqw,14px);line-height:1.2}
    #plainTitle .pt-menu .pt-row-blank{position:relative;background:#12686e;color:white;border-color:#73a5ac;box-shadow:0 3px #0e4856}

    #plainTitle .pt-menu .pt-start::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;border-radius:inherit;background:linear-gradient(#ee6a45,#d0452c);animation:ptStartTint 6s ease-in-out infinite}
    @keyframes ptStartTint{0%,7%,43%,50%,100%{opacity:0}22%,28%{opacity:1}}
    @keyframes ptStartPulse{
      0%,7%,43%,50%,100%{border-color:#143c60;box-shadow:0 3px 0 #082e54,0 0 0 0 rgba(235,60,40,0)}
      22%,28%{border-color:#a8341f;box-shadow:0 4px 0 #84271a,0 0 18px 7px rgba(235,60,40,.7)}
    }
    /* Match the Europe/USA alternating six-second cycle for both Japan languages. */
    @media (prefers-reduced-motion:no-preference){
      #plainTitle .pt-menu button.pt-row-blank{position:relative;isolation:isolate;animation:ptBlankGlow 6s ease-in-out infinite}
      #plainTitle .pt-menu button.pt-row-blank::before{content:"";position:absolute;inset:0;pointer-events:none;z-index:-1;border-radius:inherit;background:linear-gradient(#ee6a45,#d0452c);opacity:0;animation:ptBlankTint 6s ease-in-out infinite}
    }
    @keyframes ptBlankTint{
      0%,50%,57%,93%,100%{opacity:0}
      72%,78%{opacity:1}
    }
    @keyframes ptBlankGlow{
      0%,50%,57%,93%,100%{border-color:#73a5ac;box-shadow:0 0 0 #84271a,0 0 0 0 rgba(235,60,40,0)}
      72%,78%{border-color:#a8341f;box-shadow:0 4px 0 #84271a,0 0 18px 7px rgba(235,60,40,.7)}
    }
    @media (prefers-reduced-motion:reduce){
      #plainTitle .pt-menu .pt-start,#plainTitle .pt-menu .pt-start::before{animation:none}
      #plainTitle .pt-menu .pt-start{border-color:#a8341f;box-shadow:0 4px 0 #84271a}
    }
    #plainTitle .pt-menu .pt-buy{-webkit-tap-highlight-color:transparent;background:#ffd267;color:#423116}
    #plainTitle .pt-menu .pt-b:active{transform:translateY(2px);box-shadow:none}
    #plainTitle .pt-menu .pt-b:focus-visible{outline:3px solid #db4b37;outline-offset:2px}
    #plainTitle .pt-menu{gap:min(2.2cqw,12px)}

    #plainTitle .pt-menu .pt-b span span{display:inline-block;font-size:0;border: min(1.1cqw,5px) solid transparent;border-left: min(1.7cqw,8px) solid #137d77;border-right:0;vertical-align:middle}
    @media (min-aspect-ratio:1/2) and (max-height:1050px){
      #plainTitle .pt-menu .pt-b{min-height:10.6cqw;padding:1cqw .6cqw}
      #plainTitle .pt-menu .pt-big{min-height:14.5cqw}
      #plainTitle .pt-menu{gap:1.85cqw}
      #plainTitle .pt-menu .pt-buy small{font-size:2.95cqw}

    }
    #plainTitle .pt-buy small{color:inherit}
  `;
  css += `
    #plainTitle .pt-purchase{box-sizing:border-box;width:min(92vw,420px);max-height:92dvh;overflow:auto;margin:auto;padding:clamp(16px,5vw,26px);border:2px solid #d9b25f;border-radius:18px;background:#102d50;color:#fff9ed;font:500 clamp(14px,4vw,17px)/1.55 system-ui,sans-serif;text-align:left}
    #plainTitle .pt-purchase::backdrop{background:#081c37a1}
    #plainTitle .pt-purchase button,#plainTitle .pt-purchase a{display:block;box-sizing:border-box;cursor:pointer;background:#215182;color:#fff;border:1px solid #9fc6df;border-radius:10px;padding:10px;width:100%;font:750 1em/1.4 system-ui;text-align:center;text-decoration:none}
    #plainTitle .pt-purchase .pt-x{position:absolute;right:10px;top:10px;width:34px;padding:4px;font-size:18px}
    #plainTitle .pt-purchase h2{font-size:1.32em;color:#ffdc84;text-align:center;margin:0 22px 4px}
    #plainTitle .pt-purchase p{margin:0 0 14px}
    #plainTitle .pt-purchase .pt-cost{text-align:center;font-size:.88em}
    #plainTitle .pt-purchase ol{margin:14px 0;padding:12px 0 0 1.55em;border-top:1px solid #ffffff42}
    #plainTitle .pt-purchase li{margin:6px 0}
    #plainTitle .pt-purchase li::marker,#plainTitle .pt-purchase strong{font-weight:bold;color:#ffda7d}
    #plainTitle .pt-purchase .pt-benefits{background:#ffffff0f;padding:12px;border-radius:10px;font-size:.91em}
    #plainTitle .pt-purchase .pt-gold{background:#ffd267;color:#342a16;border-color:#ffe4a0;margin:10px 0}
    #plainTitle .pt-purchase input{box-sizing:border-box;display:block;text-align:center;width:100%;margin-top:10px;padding:10px;border:1px solid #a9c8df;border-radius:8px;color:#102d50;background:white;font:bold 22px system-ui;letter-spacing:.2em}
    #plainTitle .pt-purchase [role=status]{color:#ffbeb2;font-size:.9em}
  `;
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var bg = `
    <div class="pt-grid" aria-hidden="true"></div>
    <svg class="pt-atlas" viewBox="0 0 390 260" aria-hidden="true">
      <g transform="translate(28 47) scale(.74)" stroke="#245273" fill="none">
        <circle r="26"/><circle r="22" stroke-dasharray="1 3"/>
        <path d="M-34 0H34M0 -32V32" opacity=".5"/>
        <g class="pt-needle"><path fill="#f3684d" stroke="none" d="M0 -32L7 0 0 6 -7 0Z"/>
        <path fill="#193c60" stroke="none" d="M0 32L7 0 0 -6 -7 0Z"/>
        <circle r="3" fill="#fffaf0"/></g>
        <text y="-36" fill="#193c60" stroke="none" text-anchor="middle" font-size="11" font-weight="800">N</text>
      </g>
      <g opacity=".22" fill="none" stroke="#448c9b" stroke-width="1.6" stroke-linecap="round">
        <path stroke-dasharray="3 5" d="M398 216Q310 238 292 194C280 164 328 185 299 199Q262 218 251 192"/>
        <path d="M43 137q6 -5 12 0t12 0t12 0M53 143q6 -5 12 0t12 0M311 134q6 -5 12 0t12 0t12 0M323 140q6 -5 12 0t12 0"/>
      </g>
      ${[[109,29,0],[170,59,-3.5],[22,123,-1.5],[173,222,-4.6],[330,240,-2.6]].map(([x,y,delay])=>
        `<g class="pt-spark" transform="translate(${x} ${y})" style="--delay:${delay}s">
          <path d="M0 -11Q1 0 9 0Q1 1 0 11Q-1 1 -9 0Q-1 0 0 -11Z"/>
        </g>`).join('')}
    </svg>
    <svg class="pt-land" viewBox="0 0 390 190" aria-hidden="true">
      <circle class="hybrid-sun" cx="353" cy="90" r="35" fill="#ffb642"/>
      <g transform="translate(-36 0)"><path fill="#75b0c7" d="M-50 161Q23 117 62 52H86Q134 125 214 153Z"/>
      <path fill="#fff" d="M40 84L62 52H86L109 84 88 75 84 88 69 73 57 90 56 77Z"/>
      <path fill="#4681ab" d="M-35 163Q27 123 56 77L57 90 69 73 27 154Z"/></g>
      <path fill="#74c4ac" d="M-5 122Q49 98 123 130T274 123T400 85V190H-5Z"/>
      <path fill="#219787" d="M-5 103Q35 111 92 143T239 144T400 115V190H-5Z"/>
      <path fill="#196277" d="M-5 138Q100 126 188 164Q309 137 395 132V190H-5Z"/>
      <g fill="#143f5e"><path id="pt-pine" d="M0 0l-11 21h5l-10 17h13v9h6v-9h13L6 21h5z" transform="translate(24 104)"/>
      <use href="#pt-pine" x="24" y="12"/><use href="#pt-pine" x="341" y="-7"/><use href="#pt-pine" x="315" y="9"/>
      <path d="M-5 145Q115 177 210 161T400 148V190H-5Z"/></g>
    </svg>
    <div class="pt-index" aria-hidden="true"><i></i> JAPAN　/　47 PREFECTURES</div>`;
  var A = ' <span aria-hidden="true">▶︎</span>';
  const english = document.documentElement.lang === "en";
  // Map frame: height, scale, center in the quiz map, then callouts
  // [prefecture, point on land, label position in the 360-unit frame, color].
  function addRegionMap(page) {
    const layouts = {
      shikoku:[192,1.06,368,718,[
        [37,416,662,294,24,1],[36,440,697,303,105,3],
        [39,358,727,224,165,0],[38,335,709,55,62,2]]],
      kyushu:[300,.69,110,798,[
        [40,165,715,216,30,0],[41,119,729,60,49,1],[42,93,749,49,136,3],
        [43,161,794,57,173,2],[44,226,750,307,75,1],[45,209,844,302,174,0],
        [46,139,882,298,237,3],[47,606,913,52,279,2]]],
      chugoku:[197,.82,320,584,[
        [31,408,559,303,36,1],[32,321,571,94,38,0],[33,407,605,309,145,2],
        [34,330,627,191,175,3],[35,239,653,56,116,1]]],
      kinki:[239,1,538,634,[
        [28,478,586,57,45,0],[26,521,573,150,18,1],[25,578,573,300,45,2],
        [27,530,623,58,121,3],[29,560,664,300,171,0],[30,528,700,60,209,1],[24,605,652,313,109,3]]],
      chubu:[278,.71,690,462,[
        [15,776,375,305,28,0],[16,660,456,159,79,1],[17,629,437,59,65,3],
        [18,583,517,50,163,2],[21,646,525,74,213,0],[20,722,498,297,116,2],
        [19,760,548,307,181,1],[23,657,598,132,258,1],[22,742,608,287,253,3]]],
      kanto:[232,1.06,837,506,[
        [10,786,459,54,41,1],[9,843,446,191,18,0],[8,887,481,309,65,3],
        [11,816,511,54,100,2],[13,826,534,51,154,1],[14,816,560,71,208,0],[12,875,554,303,180,2]]],
      tohoku:[278,.6,900,218,[
        [2,909,87,280,28,1],[5,881,173,71,75,0],[3,952,188,298,106,3],
        [6,863,275,66,163,1],[4,926,286,296,189,2],[7,874,374,75,244,3]]],
      hokkaido:[215,.46,347,239,[[1,335,223,228,156,0]]]
    };
    const [height,scale,cx,cy,points] = layouts[page.dataset.map];
    const colors = ['#5dccae','#ffd36c','#89baff','#fa9783'];
    const paths = [], labels = [], names = [];
    for (const [id,x,y,lx,ly,color] of points) {
      const {name,d} = window.__jpqMapPref(String(id).padStart(2,'0'));
      names.push(name);
      // Okinawa occupies a separate inset on the national map.
      const dx = id === 47 ? -609 : 0, dy = id === 47 ? -6 : 0;
      const px = 180 + (x+dx-cx)*scale, py = height/2 + (y+dy-cy)*scale;
      paths.push(`<path data-pref="${String(id).padStart(2,'0')}" transform="translate(${dx} ${dy})" d="${d}" fill="${colors[color]}"/>`);
      const w = english ? name.length*8.6+20 : name.length*17+16;
      labels.push(`<line x1="${px}" y1="${py}" x2="${lx}" y2="${ly}" stroke="#234568" stroke-width="1.4"/>
        <circle cx="${px}" cy="${py}" r="3.4" fill="#15385d" stroke="white" stroke-width="1.5"/>
        <g class="pt-name" role="button" tabindex="0">
        <rect x="${lx-w/2}" y="${ly-15}" width="${w}" height="30" rx="7" fill="white" stroke="#aac8dc"/>
        <text x="${lx}" y="${ly+5.5}" text-anchor="middle" font-size="${english?15:17}" font-weight="bold" fill="#133456">${name}</text></g>`);
    }
    page.querySelector('h2').insertAdjacentHTML('afterend',
      `<svg class="pt-region" viewBox="0 0 360 ${height}" role="group" aria-label="${page.dataset.topic}">
       ${page.dataset.map === "kyushu" ? '<rect x="6" y="197" width="111" height="99" rx="10" fill="#edfaff" stroke="#87b5cc" stroke-dasharray="4 3"/>' : ""}
       <g transform="translate(180 ${height/2}) scale(${scale}) translate(${-cx} ${-cy})" stroke="white" stroke-width="${1.6/scale}" stroke-linejoin="round">${paths.join('')}</g>
       ${labels.join('')}</svg>
       <p class="pt-map-instruction">${english ? "Tap a name to hide it or ? to show it." : "名前をタップして隠し、「？」で答え合わせ。"}
         <button type="button" class="pt-mask"></button></p>`);
    const mask = page.querySelector('.pt-mask');
    const tags = [...page.querySelectorAll('.pt-name')];
    function showName(tag, i, visible) {
      tag.querySelector('text').textContent = visible ? names[i] : (english ? '?' : '？');
      tag.setAttribute('aria-expanded', visible);
      tag.setAttribute('aria-label', visible
        ? (english ? 'Hide ' + names[i] : names[i] + 'を隠す')
        : (english ? 'Show name ' + (i+1) : (i+1) + '番の名前を表示'));
    }
    const anyVisible = () => tags.some(tag => tag.getAttribute('aria-expanded') === 'true');
    function updateMask() {
      mask.textContent = anyVisible() ? (english ? 'Hide all' : '全部隠す') : (english ? 'Show all' : '全部見る');
    }
    tags.forEach((tag,i) => {
      showName(tag,i,true);
      function toggle() {
        showName(tag,i,tag.getAttribute('aria-expanded') !== 'true');
        updateMask();
      }
      tag.addEventListener('click',toggle);
      tag.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          if (!event.repeat) toggle();
        }
      });
    });
    mask.onclick = () => {
      const show = !anyVisible();
      tags.forEach((tag,i) => showName(tag,i,show));
      updateMask();
    };
    updateMask();
  }
  function addCapitalMap(list) {
    // Each frame projects both the quiz outline and its capital pin.
    // [first, last, scale, left, top, source x, source y]
    const layouts = {
      east: {
        height:280, frames:[[2,14,.42,194,10,850,0],[1,1,.205,12,10,51,31]],
        inset:[6,5,140,133],
        labels:[[93,116],[305,58],[305,121],[309,204],[296,164],[75,171],[302,249],[82,248]]
      },
      central: {
        height:262, frames:[[15,30,.52,70,10,438,277]],
        labels:[[75,58],[304,129],[291,203],[212,237],[61,137],[46,202]]
      },
      west: {
        height:263, frames:[[31,46,.46,29,9,0,471],[47,47,.72,254,153,568,871]],
        inset:[234,143,119,114],
        labels:[[151,21],[298,80],[181,167],[305,237]]
      }
    };
    const {height,frames,inset,labels} = layouts[list.dataset.area];
    const codes = list.dataset.codes.split(' ');
    const colors = ['#55c6aa','#ffcf63','#83baff','#ff9781','#c5a5f7','#91d575','#ffb664','#64cddd'];
    const land = [], pins = [], lines = [], tags = [];
    for (const [first,last,s,left,top,x0,y0] of frames) {
      for (let id=first;id<=last;id++) {
        const code = String(id).padStart(2,'0');
        const i = codes.indexOf(code);
        const {d} = window.__jpqMapPref(code);
        land.push(`<path transform="translate(${left} ${top}) scale(${s}) translate(${-x0} ${-y0})" d="${d}"
          fill="${colors[i] || '#cadbe0'}" stroke="white" stroke-linejoin="round" stroke-width="${1.2/s}"/>`);
        if (i < 0) continue;
        const [,name,[cx,cy]] = window.__jpqCapitalPair(code);
        const x = left+(cx-x0)*s, y = top+(cy-y0)*s;
        const [lx,ly] = labels[i];
        const w = (english ? 8.6 : 17)*name.length+21;
        lines.push(`<line x1="${x}" y1="${y}" x2="${lx}" y2="${ly}" stroke="#214362" stroke-width="1.4"/>`);
        pins.push(`<circle cx="${x}" cy="${y}" r="4.2" fill="#bd3426" stroke="white" stroke-width="1.6"/>`);
        tags[i] = `<g transform="translate(${lx} ${ly})" style="cursor:pointer">
          <rect x="${-w/2}" y="-14" width="${w}" height="28" rx="8" fill="white" stroke="#aec8db"/>
          <rect x="${4-w/2}" y="-9" width="5" height="18" rx="2.5" fill="${colors[i]}"/>
          <text x="3" y="5.5" font-size="${english?15:17}" font-weight="bold" text-anchor="middle" fill="#133456"></text></g>`;
      }
    }
    const page = list.closest('article');
    page.querySelector('h2').insertAdjacentHTML('afterend',
      `<svg class="pt-region" viewBox="0 0 360 ${height}" role="img" aria-label="${page.dataset.topic}">
       ${inset ? `<rect x="${inset[0]}" y="${inset[1]}" width="${inset[2]}" height="${inset[3]}" rx="10" fill="#f3fcff" stroke="#87b5cc" stroke-dasharray="4 3"/>` : ''}
       ${land.join('')}${lines.join('')}${pins.join('')}${tags.join('')}</svg>`);
    const rows = list.querySelectorAll('button');
    page.querySelectorAll('.pt-region g').forEach((tag,i) => {
      rows[i].style.borderLeft = '1.6cqw solid '+colors[i];
      tag.querySelector('text').textContent = rows[i].querySelector('b').textContent;
      tag.onclick = () => rows[i].click();
    });
  }
  function returnButton(onReturn) {
    const home = document.createElement("button");
    home.type = "button";
    home.className = "pt-return";
    home.textContent = english ? "Back to title" : (C.returnLabel || "タイトルに戻る");
    home.onclick = onReturn;
    return home;
  }
  function seriesMenu() {
    const title = english ? "More quizzes" : "他シリーズ";
    const items = english
      ? [["usa-en","50 U.S. States · JA/EN"], ["europe-en","Europe"], ["asia","Asia (Japanese)"]]
      : [["usa","全米50州地図クイズ（日英）"], ["europe","ヨーロッパ地図クイズ"], ["asia","アジア地図クイズ"]];
    // Keep the legacy Europe edition and add the independent hybrid edition.
    if (/^\/(japan|japan-en)\//.test(location.pathname)) {
      items.splice(1, 0, english
        ? ["europe-hybrid/en.html", "Europe Map Quiz · JA/EN"]
        : ["europe-hybrid", "ヨーロッパ地図クイズ（日英ハイブリッド版）"]);
    }
    const study = english ? "Study series" : "学習版シリーズ";
    const journey = english ? "World Tour Series" : "旅する★世界シリーズ";
    const guides = [
      ["usa-muse", "ミューちゃん", "全米50州", "Mu", "50 U.S. States"],
      ["japan-sana", "サナちゃん", "日本全国47都道府県", "Sana", "Japan · 47 Prefectures"],
      ["europe-rock", "ロックちゃん", "ヨーロッパ", "Rock", "Europe"],
      ["asia-deep", "ディープちゃん", "アジア", "Deep", "Asia"]
    ];
    return `<details class="pt-series${full ? ' pt-wide' : ''}">
      <summary class="pt-b"><span>${title}${A}</span></summary>
      <nav class="pt-study-list" aria-label="${study}"><strong>${study}</strong>${items.map(([path,label]) =>
        `<a href="../${path}${path.endsWith(".html") ? "" : "/"}" target="_blank" rel="noopener noreferrer">${label}<span aria-hidden="true">↗</span></a>`).join('')}</nav>
      <nav class="pt-journey-list" aria-label="${journey}"><strong>${journey}</strong>
        ${guides.map(([path,name,area,enName,enArea]) =>
          `<a href="../${path}/${english ? 'en.html' : ''}" target="_blank" rel="noopener noreferrer">
            <img alt="" src="../${path}/icon-192.png"><b>${english ? enName : name}<small>${english ? enArea : area}</small></b><span aria-hidden="true">↗</span>
          </a>`).join('')}
      </nav>
    </details>`;
  }
  function guideButton(id, title, html) {
    if (!html) return "";
    return `<details class="pt-about pt-${id}-guide">
      <summary class="pt-b"><span>${title}${A}</span></summary>
      <section class="pt-panel" aria-label="${title}">
        <button type="button" class="pt-close" aria-label="${C.close}">×</button>
        ${html}
      </section>
    </details>`;
  }
  var el = document.createElement("div"); el.id = "plainTitle"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", C.title);
  el.innerHTML = '<div class="pt-stage">' + bg +
    '<button type="button" class="pt-compass" aria-label="' + (english ? 'Swing the compass needle' : '方位磁石の針を揺らす') + '"></button>' +
    '<svg class="pt-map" aria-hidden="true"></svg>' +
    (full ? '<span class="pt-badge">' + C.fullBadge + '</span>' :
      '<span class="pt-badge pt-trial"><i aria-hidden="true">★</i>' + (english ? 'Trial' : '体験版') + '</span>') +
    '<a class="pt-lang" href="' + C.langUrl + '" hreflang="' + C.langCode + '" lang="' + C.langCode + '">🌐 ' + C.langLabel + '</a>' +
    '<div class="pt-heading"><div class="pt-t1">' + C.heading + '</div><div class="pt-t2">' + C.subject + '</div></div>' +
    '<div class="pt-menu">' +
      '<button type="button" class="pt-b pt-wide pt-big pt-start">' + C.start + '<small>' + C.startSub + '</small></button>' +
      '<button type="button" class="pt-b pt-wide pt-big pt-fresh">' + C.fresh + '<small>' + C.freshSub + '</small></button>' +
      (full ? '' : '<button type="button" class="pt-b pt-buy" aria-haspopup="dialog"><span>' + C.buy + A + '</span><small>' + C.price + '</small></button>') +
      seriesMenu() +
      '<button type="button" class="pt-b pt-help"><span>' + C.help + A + '</span></button>' +
      '<button type="button" class="pt-b pt-inst"><span>' + C.install + A + '</span></button>' +
      guideButton("tips", C.tips, C.tipsHtml) +
      guideButton("about", C.about, C.aboutHtml) +
    '</div>' +
    '<section class="pt-panel" hidden></section>' +
    '</div>';

  const backButtons = document.querySelectorAll("#plainTitleBack, #mapTitleBack");
  const game = document.querySelector(".wrap");
  let fade;
  function showTitle() {
    clearTimeout(fade);
    el.classList.remove("pt-hide");
    el.inert = false;
    document.body.appendChild(el);
    const focusStart = [...backButtons].includes(document.activeElement);
    game.inert = true;
    document.dispatchEvent(new Event("plain-title-open"));
    if (focusStart) el.querySelector(".pt-start").focus({preventScroll:true});
  }
  function hide() {
    el.inert = true;
    game.inert = false;
    document.dispatchEvent(new Event("plain-title-close"));
    el.classList.add("pt-hide");
    fade = setTimeout(() => el.remove(), 400);
  }
  function panel(html, install = false) {
    var p = el.querySelector(".pt-stage > .pt-panel");
    if (install) {
      const back = english ? "Title" : "タイトルへ";
      p.innerHTML = '<header class="pt-install-head"><button type="button" class="pt-close">' + back + '</button><h2>' + C.installTitle + '</h2></header><div class="pt-install-body">' + html + '</div>';
    } else {
      p.innerHTML = '<button type="button" class="pt-close" aria-label="' + C.close + '">×</button>' + html;
    }
    p.classList.toggle("pt-install-open", install);
    p.classList.remove("pt-help-open");
    p.onkeydown = null;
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
    dst.appendChild(g);
    if (full && C.islandReset) setupIslandReset(dst);
    return true;
  }
  function setupIslandReset(map) {
    // Follow the islands in the title SVG's 1000-unit coordinate system.
    const zone = document.createElementNS(map.namespaceURI, "polyline");
    zone.setAttribute("points", "400,145 552,0 710,0 710,85 552,265 463,276 442,225 400,200 400,145");
    zone.style.cssText = "fill:transparent;stroke:none;pointer-events:all;touch-action:manipulation;-webkit-tap-highlight-color:transparent";
    map.append(zone);
    let taps = [];
    const reset = () => { taps = []; };
    document.addEventListener("pointerdown", event => {
      if (event.target !== zone || !event.isPrimary || event.button !== 0) reset();
    }, true);
    zone.addEventListener("pointercancel", reset);
    document.addEventListener("visibilitychange", reset);
    document.addEventListener("plain-title-close", reset);
    zone.addEventListener("click", event => {
      if (event.button !== 0) return;
      const now = performance.now();
      taps = taps.filter(time => now - time <= 2000);
      taps.push(now);
      if (taps.length < 4) return;
      reset();
      // The Japanese and English editions accept each other's purchase.
      try {
        for (const [key] of C.unlockKeys) localStorage.removeItem(key);
      } catch {
        alert(english ? "Could not return to trial mode." : "体験版に戻せませんでした。");
        return;
      }
      location.reload();
    });
  }
  // Land on the Start button, walk, call and depart.
  function setupCrane() {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const wing = `
      <path fill="#192938" d="M-17 3Q-39 -9 -40 -24L-32 -21L-37 -29L-28 -25L-31 -33L-21 -30L-23 -36L-10 -30L5 -6Z"/>
      <path fill="#fffefa" stroke="#567788" stroke-width="1.3" d="M-17 2Q-17 -10 -32 -32L-57 -55Q-53 -57 -40 -50L-52 -62Q-48 -64 -34 -54L-43 -67Q-39 -68 -26 -56L-31 -67Q-25 -67 -17 -56Q1 -43 10 -5"/>
      <path fill="#c6dee6" d="M-17 2Q-18 -15 -32 -32L-45 -46L-24 -31L-31 -42L-17 -29L-20 -39Q-4 -25 -3 -5Z"/>`;
    el.querySelector('.pt-map').insertAdjacentHTML('afterend',`
      <svg class="pt-crane" aria-hidden="true" viewBox="-88 -78 184 156"
        style="display:none;position:absolute;pointer-events:none;width:23cqw;left:0;top:0;z-index:4;overflow:visible;filter:drop-shadow(0 2px 2px #16496938)">
        <g class="far" style="filter:brightness(.88)">${wing}</g>
        <g fill="none" stroke="#182937" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round">
          <path class="leg-a"/><path class="leg-b"/>
        </g>
        <path class="neck" stroke="#182937" fill="none" stroke-width="9" stroke-linecap="round"/>
        <path class="nape" stroke="white" fill="none" stroke-width="3"/>
        <path fill="#fffefa" stroke="#567788" stroke-width="1.5" d="M-44 -3L-29 -5Q-12 -17 12 -10Q24 -7 18 1Q2 18 -31 3L-45 2L-38 0Z"/>
        <g class="crane-head">
          <ellipse fill="#182937" rx="10" ry="7"/>
          <path fill="white" d="M-10-2Q0-9 9-4Q-1-4-9 2Z"/>
          <path fill="#ef332b" d="M-8-4Q-2-13 8-5L7-3Q0-6-8-2Z"/>
          <circle cx="3" cy="0" r="1.7" fill="#ffd45a"/>
          <path fill="#e5ae55" stroke="#73542d" d="M8-3L33 0H8Z"/>
          <path class="mandible" fill="#bf853e" stroke="#73542d" d="M8 0H32L8 3Z"/>
        </g>
        <g class="near">${wing}</g>
        <g class="rest-wing">
          <path fill="#172939" d="M-42 2Q-14-17 7-6Q12 7-17 12L-14 8L-33 10L-29 6Z"/>
          <path fill="#f9fdfc" stroke="#8ca7b6" d="M-32-1Q-7-17 8-6Q5 5-22 6L-17 2L-29 3Z"/>
        </g>
      </svg>`);
    const bird=el.querySelector('.pt-crane'), stage=el.querySelector('.pt-stage');
    const button=el.querySelector('.pt-start'), panel=el.querySelector('.pt-stage > .pt-panel');
    const part=name=>bird.querySelector('.'+name);
    const near=part('near'),far=part('far'),folded=part('rest-wing');
    const head=part('crane-head'),neck=part('neck'),nape=part('nape'),bill=part('mandible');
    const legs=[part('leg-a'),part('leg-b')];
    const call=new Audio();
    call.preload='none';call.src='../japan/crane-call.mp3';call.volume=.55;
    const allowed=()=>!window.hybridNight?.active&&!el.inert&&el.isConnected&&panel.hidden&&!reduced.matches&&!document.hidden;
    const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
    const mix=(a,b,t)=>a+(b-a)*t;
    let timer,frame;
    function schedule(first){
      clearTimeout(timer);cancelAnimationFrame(frame);
      call.pause();bird.style.display='none';
      if(allowed())timer=setTimeout(fly,first?20000+Math.random()*20000:30000+Math.random()*35000);
    }
    function sing(){
      if(document.getElementById('soundToggle')?.classList.contains('muted'))return;
      try{
        if(localStorage.getItem(english?'jpqen_sound_v1':'jpq_sound_v1')==='0')return;
        call.currentTime=0;
        call.play().catch(()=>{}); // Browsers may require a prior user gesture.
      }catch{}
    }
    function fly(){
      if(!allowed())return schedule(true);
      bird.style.display='block';
      const start=performance.now();
      let called=false;
      function move(now){
        if(!allowed())return schedule(true);
        const t=Math.max(0,(now-start)/1000);
        if(t>=16)return schedule(false);
        const box=stage.getBoundingClientRect(),b=button.getBoundingClientRect();
        const unit=bird.getBoundingClientRect().width/184;
        if(!unit)return schedule(true);
        const approach=1-ease(t/4.8), exit=ease((t-11.3)/4.7);
        const standing=ease((t-3.8)/1.0)*(1-ease((t-11.25)/.9));
        const tuck=ease((t-4.7)/.48)*(1-ease((t-10.95)/.4));
        const steps=Math.max(0,Math.min(6,(t-5.45)/.42));
        const stride=b.width*.055/unit, bob=Math.sin(steps*Math.PI)**2;
        const raise=ease((t-8.35)/.75)*(1-ease((t-10.38)/.65));
        const crouch=5*Math.exp(-(((t-4.89)/.14)**2))+5*Math.exp(-(((t-11.23)/.17)**2));
        const x=mix(mix(b.left-box.left+b.width*.145+stride*steps*unit,-105*unit,approach),box.width+105*unit,exit);
        const y=b.top-box.top-(49+2*bob-crouch)*unit-box.height*(.19*approach+.26*Math.sqrt(exit));
        bird.style.transform='translate3d('+(x-88*unit)+'px,'+(y-78*unit)+'px,0)';
        // A planted foot stays fixed on the button while its partner swings forward.
        legs.forEach((leg,i)=>{
          let foot=i ? .5 : -.5,lift=0;
          for(let n=i;n<6;n+=2){
            const u=Math.max(0,Math.min(1,steps-n));
            foot+=2*ease(u);
            lift+=10*Math.sin(Math.PI*u);
          }
          const fx=mix(-74,(foot-steps)*stride,standing);
          const fy=mix(i?10:5,49+2*bob-crouch-lift,standing);
          const jointX=mix(-42,-8+i*6+fx*.36-lift*.65,standing);
          leg.setAttribute('d','M'+(-10+6*i)+' 4L'+jointX+' '+(fy*.52)+'L'+fx+' '+fy+'l'+mix(-8,9,standing)+' 0');
        });
        const hx=mix(60,29+3*bob-12*raise,standing),hy=mix(-10,-38-19*raise,standing);
        const curve='M13 -5Q'+mix(31,10-10*raise,standing)+' '+mix(-5,-20,standing)+' '+hx+' '+hy;
        neck.setAttribute('d',curve);nape.setAttribute('d',curve);nape.setAttribute('transform','translate(-2 -2)');
        head.setAttribute('transform','translate('+hx+' '+hy+') rotate('+(-61*raise+4*standing)+')');
        if(!called&&t>=8.82){called=true;if(t<9.15)sing()}
        const open=ease((t-9.07)/.14)*(1-ease((t-10.12)/.16));
        bill.setAttribute('transform','rotate('+(open*(17+2*Math.sin(27*t)))+' 8 0)');
        const lift=(.32+.67*Math.cos(2*Math.PI*t/.74))*(1-tuck);
        near.setAttribute('transform','scale(1 '+lift+')');
        far.setAttribute('transform','matrix(.85 0 -.43 '+(.7*lift+.22)+' 2 -4)');
        near.style.opacity=far.style.opacity=1-tuck;folded.style.opacity=tuck;
        frame=requestAnimationFrame(move);
      }
      frame=requestAnimationFrame(move);
    }
    new MutationObserver(()=>schedule(true)).observe(panel,{attributes:true,attributeFilter:['hidden']});
    const restart = () => schedule(true);
    document.addEventListener('hybrid-theme-change',restart);
    document.addEventListener('plain-title-open',restart);
    document.addEventListener('plain-title-close',restart);
    document.addEventListener('visibilitychange',restart);
    reduced.addEventListener('change',restart);
  }

  function mount() {
    window.hybridNight?.mount(el);
    setupCrane();
    for (const back of backButtons) back.addEventListener("click", showTitle);
    if (!skipTitle) showTitle();
    for (const about of el.querySelectorAll(".pt-about")) {
      const closeAbout = () => {
        about.open = false;
        about.querySelector("summary").focus();
      };
      about.querySelector(".pt-close").addEventListener("click", closeAbout);
      const reading = about.querySelector(".pt-reading");
      if (about.classList.contains("pt-tips-guide")) window.JapanStudy?.prepare(reading);
      const pages = reading.querySelectorAll("article");
      const [prev, next] = about.querySelectorAll(".pt-pages button");
      prev.before(returnButton(closeAbout));
      let jump;
      if (about.classList.contains("pt-tips-guide")) {
        jump = document.createElement("select");
        jump.setAttribute("aria-label", english ? "Choose a topic" : "目次から選ぶ");
        pages.forEach((page, i) => jump.add(new Option((i + 1) + ". " + page.dataset.topic, i)));
        reading.before(jump);
        jump.onchange = () => showPage(jump.selectedIndex);
        reading.querySelectorAll(".pt-pairs").forEach(list => {
          const mask = list.nextElementSibling;
          const hint = mask.nextElementSibling;
          const instruction = list.previousElementSibling;
          instruction.classList.add("pt-map-instruction");
          instruction.append(mask);
          const rows = list.dataset.codes.split(" ").map((code,i) => {
            const [name, capital] = window.__jpqCapitalPair(code);
            const item = document.createElement("li");
            const row = document.createElement("button");
            row.type = "button";
            row.innerHTML = `<span>${name}</span><span>→</span><b></b>`;
            function reveal(visible) {
              row.setAttribute("aria-expanded", visible);
              const answer = visible ? capital : "？";
              row.querySelector("b").textContent = answer;
              const label = list.closest('article').querySelectorAll('.pt-region text')[i];
              if (label) label.textContent = answer;
            }
            reveal(true);
            row.onclick = () => { reveal(row.getAttribute("aria-expanded") !== "true"); updateMask(); };
            item.append(row);
            list.append(item);
            return reveal;
          });
          function updateMask() {
            hint.hidden = !!list.querySelector('[aria-expanded="false"]');
            mask.textContent = list.querySelector('[aria-expanded="true"]')
              ? (english ? "Hide all answers" : "全部隠す") : (english ? "Show all answers" : "全部見る");
          }
          mask.onclick = () => {
            const show = !list.querySelector('[aria-expanded="true"]');
            rows.forEach(reveal => reveal(show));
            updateMask();
          };
          updateMask();
        });
        reading.querySelectorAll(".pt-practice").forEach(button => {
          button.onclick = () => {
            window.__jpqPracticeCapitals();
            about.open = false;
            hide();
          };
        });
      }
      let current = 0;
      function showPage(index) {
        current = index;
        if (jump) jump.selectedIndex = index;
        pages.forEach((page, i) => { page.hidden = i !== current; });
        const page = pages[current];
        const list = page.querySelector(".pt-pairs[data-area]");
        if (list && !page.querySelector(".pt-region")) addCapitalMap(list);
        if (page.dataset.map && !page.querySelector(".pt-region")) addRegionMap(page);
        prev.disabled = current === 0;
        next.disabled = current === pages.length - 1;
        about.querySelector(".pt-pages span").textContent = (current + 1) + " / " + pages.length;
        window.JapanStudy?.decorate(page);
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
    window.JapanStudy?.mount(el);
    // Keep the existing blank-map click handler, but put it beside Restart.
    const studyTools = el.querySelector(".study-tools");
    const blank = studyTools?.querySelector(".study-blank");
    if (blank) {
      const fresh = el.querySelector(".pt-fresh");
      fresh.classList.remove("pt-wide");
      fresh.classList.add("pt-row-fresh");
      blank.classList.add("pt-b", "pt-row-blank");
      blank.innerHTML = english
        ? '<small>QUICK PLAY</small><span>Blank map ›</span>'
        : '<small>シンプル機能</small><span>白地図で腕試し ›</span>';
      fresh.after(blank);
      studyTools.remove();
    }

    const needle = el.querySelector(".pt-needle");
    let swing;
    el.querySelector(".pt-compass").addEventListener("click", () => {
      const current = getComputedStyle(needle).transform;
      swing?.cancel();
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        swing = needle.animate([{opacity:0.45},{opacity:1}], 250);
        return;
      }
      // Advance the idle animation to its still interval before taking over.
      const idle = needle.getAnimations().find(a => a.animationName === "northSettle");
      if (idle) idle.currentTime = 2000;
      const angles = [62,-40,24,-13,6,-2,0];
      swing = needle.animate([
        {transform:current, easing:"ease-out"},
        ...angles.map(angle => ({transform:"rotate("+angle+"deg)", easing:"ease-in-out"}))
      ], 1540);
    });
    el.querySelector(".pt-start").addEventListener("click", hide);
    el.querySelector(".pt-fresh").addEventListener("click", function () {
      if (!confirm(C.freshConfirm)) return;
      try { if (typeof window[C.freshFn] === "function") window[C.freshFn](); } catch (e) {}
      hide();
    });
    const series = el.querySelector(".pt-series");
    // The first and third presses use native details open/close.
    series.querySelector("summary").addEventListener("click", event => {
      if (!series.open) {
        series.classList.remove("pt-journey");
      } else if (!series.classList.contains("pt-journey")) {
        event.preventDefault();
        series.classList.add("pt-journey");
      }
    });
    el.addEventListener("click", event => {
      if (!series.contains(event.target) || event.target.closest("a")) series.open = false;
    });
    el.addEventListener("keydown", event => {
      if (series.open && event.key === "Escape") {
        series.open = false;
        series.querySelector("summary").focus();
      }
    });
    el.querySelector(".pt-help").addEventListener("click", function () {
      panel(C.helpHtml);
      window.JapanStudy?.decorate(el.querySelector(".pt-manual"));
      const manual = el.querySelector(".pt-manual");
      const container = manual.parentElement;
      container.classList.add("pt-help-open");
      const sections = manual.querySelector(".pt-sections");
      const close = container.querySelector(".pt-close");
      const footer = document.createElement("div");
      footer.className = "pt-pages";
      footer.append(returnButton(() => close.click()));
      manual.append(footer);
      close.addEventListener("click", () => el.querySelector(".pt-help").focus({preventScroll:true}));
      close.focus({preventScroll:true});
      container.onkeydown = event => {
        if (event.key === "Escape") {
          close.click();

        }
      };
      manual.addEventListener("click", event => {
        const summary = event.target.closest("summary");
        if (!summary || summary.parentElement.open) return;
        manual.querySelectorAll("details[open]").forEach(item => { item.open = false; });
        requestAnimationFrame(() => {
          sections.scrollTop += summary.getBoundingClientRect().top - sections.getBoundingClientRect().top;
        });
      });
    });
    el.querySelector(".pt-inst").addEventListener("click", function () {
      panel(C.installHtml, true);
      window.setupPlainInstall(el.querySelector(".pt-stage > .pt-panel"));
    });
    var n = 0; (function tryCopy() { if (!copyMap() && n++ < 30) setTimeout(tryCopy, 150); })();
    const buy = el.querySelector(".pt-buy");
    if (buy) setupPurchase(buy);
  }
  function setupPurchase(buy) {
    const t = (ja, en) => document.documentElement.lang === "en" ? en : ja;
    const dialog = document.createElement("dialog");
    dialog.className = "pt-purchase";
    dialog.innerHTML = `
      <button class="pt-x" type="button" aria-label="${C.close}">×</button>
      <div class="pt-guide">
        <h2 id="pt-guide-heading">${C.buy} ${t("300円", "¥300")}</h2>
        <p class="pt-cost">${t("日英ハイブリッド版の専用コードで、日本語と英語の両方を遊べます。", "One hybrid edition code unlocks both Japanese and English.")}</p>
        <ol ${C.buyUrl ? "" : "hidden"}>
          <li>${t("下の「BOOTHで購入する」から購入します。", "Select “Buy on BOOTH” to make your purchase.")}</li>
          <li>${t("購入後にPDFを開き、6桁の解除コードを確認します。", "Open the PDF and find your 6-digit code.")}</li>
          <li>${t("この画面に戻り、「アンロック」でコードを入力します。", "Return here, select “Unlock” and enter the code.")}</li>
        </ol>
        <p class="pt-benefits"><strong>${t("購入版でできること", "What’s included")}</strong><br>
        ${t("全モードと習得マップ、豆知識図鑑が使えます。シルエットと県旗も毎日何問でも練習できます。", "All modes, the mastery map and the full fact book, plus unlimited practice with silhouettes and flags.")}</p>
        <a class="pt-gold" href="${C.buyUrl}" target="_blank" rel="noopener noreferrer">${t("BOOTHで購入する", "Buy on BOOTH")} ›</a>
        <button type="button" class="pt-unlock">🔒 ${t("アンロック","Unlock")}</button>
      </div>
      <form hidden>
        <h2 id="pt-code-heading">${t("購入版をアンロック","Unlock the full version")}</h2>
        <label>${t("日英ハイブリッド版のPDFにある6桁の専用コードを入力してください。","Enter the 6-digit code from your hybrid edition PDF.")}
          <input type="text" inputmode="numeric" maxlength="6" autocomplete="off" required aria-describedby="pt-code-msg">
        </label>
        <div role="status" id="pt-code-msg"></div>
        <button type="submit" class="pt-gold">${t("アンロック","Unlock")}</button>
        <button type="button" class="pt-return">${t("購入方法に戻る","Back to purchase guide")}</button>
      </form>`;
    el.appendChild(dialog);
    const guide = dialog.querySelector(".pt-guide");
    const form = dialog.querySelector("form");
    const input = form.querySelector("input");
    const unlock = guide.querySelector("button");
    function view(enterCode) {
      guide.hidden = enterCode;
      form.hidden = !enterCode;
      dialog.setAttribute("aria-labelledby", enterCode ? "pt-code-heading" : "pt-guide-heading");
      dialog.scrollTop = 0;
    }
    buy.onclick = () => { view(false); dialog.showModal(); };
    dialog.querySelector(".pt-x").onclick = () => dialog.close();
    window.hybridPurchase.prepareLink(guide.querySelector("a"));
    guide.querySelector("a").onclick = () => {
      try { if (window.gtag) gtag("event", "trial_title_buy"); } catch (e) {}
    };
    unlock.onclick = () => {
      form.reset();
      form.querySelector("[role=status]").textContent = "";
      view(true);
      input.focus();
    };
    form.querySelector(".pt-return").onclick = () => { view(false); unlock.focus(); };
    form.onsubmit = event => {
      event.preventDefault();
      const msg = form.querySelector("[role=status]");
      if (!/^[0-9０-９]{6}$/.test(input.value)) {
        msg.textContent = t("数字を6桁入力してください。", "Please enter six digits.");
        input.focus();
        return;
      }
      window.__jpqUnlock(input.value, msg);
    };
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();

/* Language links use the same routes as the quiz, including the installed app. */
(()=>{
 const dir=location.pathname.split('/')[1].replace(/-en$/,'');
 if(!['japan','usa','europe-hybrid','asia','europe'].includes(dir))return;
 const en=document.documentElement.lang.startsWith('en');
 const tw=!en&&new URLSearchParams(location.search).get('lang')==='zh-TW';
 const single=dir==='asia'||dir==='europe';
 const next=tw?'ja':en||single?'zh-TW':'en';
 const name={ja:'日本語',en:'English','zh-TW':'繁體中文'}[next];
 if(single){
   const a=document.createElement('a');
   a.id='plainLocale';
   a.style.cssText='color:inherit;font:700 13px system-ui;text-decoration:underline;white-space:nowrap;display:inline-block;padding:3px 0';
   document.querySelector('.header .title')?.append(a);
 }
 for(const a of document.querySelectorAll('.us-top a,.pt-lang,.us-switch,#mapLangSwitch,#plainLocale')){
   const map=a.matches('.us-switch,#mapLangSwitch');
   const dest=new URL('/'+dir+'/'+(next==='en'?'en.html':''),location.href);
   if(next==='zh-TW')dest.searchParams.set('lang','zh-TW');
   if(map)dest.searchParams.set('play','1');
   a.href=dest.href;
   a.lang=a.hreflang=next;
   a.title=name;
   a.setAttribute('aria-label',name);
   a.textContent=map?{ja:'日',en:'EN','zh-TW':'繁中'}[next]:(a.matches('.us-top a')?'◎ ':'🌐 ')+name;
 }
 const badge=document.querySelector('.us-top b');
 if(badge)badge.textContent='★ JA / EN / 繁中 ★';
 if(!tw)return;
 const install=document.createElement('script');install.src='../common/plain-tw-install.js?v=1';install.async=false;document.head.append(install);
 if(dir==='japan'){const tips=document.createElement('script');tips.src='../common/plain-tw-tips.js?v=1';tips.async=false;document.head.append(tips);}
 const script=document.createElement('script');
 script.async=false;
 script.src='../common/plain-tw.js?v=3';
 document.head.append(script);
})();
