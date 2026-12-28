// Companion activities for the two character-free Japan editions.
(() => {
  const en = document.documentElement.lang === 'en';
  const t = (ja,eng) => en ? eng : ja;
  const prefix = en ? 'jpqen_' : 'jpq_';
  const codes = Array.from({length:47},(_,i)=>String(i+1).padStart(2,'0'));
  const pref = code => window.__jpqMapPref(code);
  const read = key => {
    if(key!=='kana') return mainRecords.get(key)||{};
    try { return JSON.parse(localStorage.getItem(prefix+key+'_v1')) || {}; } catch { return {}; }
  };
  const {state,save,watch} = window.openBlankRecords('japan',en);
  const study=mainRecords.get('study');
  for (const key of ['blank','blankCapitals','blankBest']) state[key] ||= {};
  const count = map => codes.filter(c=>map[c]).length;
  let root, dlg;
  watch(()=>{
    if(dlg?.open && dlg.classList.contains('blank-screen')) blank();
  });
  function record(code,ok,capital=false) {
    if (!codes.includes(code)) return;
    if (ok) study[capital?'capitals':'places'][code]=true;
    const key = (capital?'C':'P')+code;
    if (!ok || study.missed[key]) study.missed[key]=ok?2:1;
    mainRecords.set('study',study);
  }
  // Import only records that distinguish a prefecture answer from a capital answer.
  function importRecords() {
    if (study.imported) return;
    const mastery=read('mastery'), weak=read('weak'), capWeak=read('capital_weak');
    for (const c of codes) {
      if (mastery[c]?.[0]) study.places[c]=true;
      if (weak[c] || mastery[c]?.[1]) study.missed['P'+c]=weak[c]?1:2;
      if (capWeak[c]) study.missed['C'+c]=1;
    }
    for (const [mode,game] of Object.entries(read('state').states || {})) {
      for (const c of codes) if (game.answered?.[c])
        study[mode.startsWith('capital')?'capitals':'places'][c]=true;
    }
    study.imported=true;
    mainRecords.set('study',study);
  }
  function mount(el) {
    root=el;
    importRecords();
    const style=document.createElement('style');
    style.textContent=`
    #plainTitle .pt-map{left:50%;top:36.5%;width:min(71cqw,36.5dvh)}
    #plainTitle .pt-menu{--menu-top:55dvh}
    #plainTitle .pt-map-instruction>span{flex:1}
    #plainTitle .pt-manual summary:has(ruby){display:block}
    #plainTitle .pt-manual summary:has(ruby)::after{float:right}
    #plainTitle .pt-manual dt:has(ruby){line-height:1.9}
    #plainTitle .pt-reading:has(ruby){line-height:1.95}
    #plainTitle .pt-reading:has(ruby) h2{line-height:1.8}
    #plainTitle .pt-reading:has(ruby) strong{white-space:normal}
    #plainTitle .study-tools{position:absolute;right:2.5%;top:48%;transform:translateY(-50%);width:22%}
    #plainTitle .study-caption{position:absolute;bottom:calc(100% + .8cqw);width:100%;text-align:center;white-space:nowrap;color:#115960;font:750 min(3.2cqw,18px)/1.35 system-ui,sans-serif}
    #plainTitle .study-tools button{width:100%;font:750 min(3.2cqw,19px)/1.25 system-ui;color:#123853;cursor:pointer;background:#fffef7;border:1px solid #73a5ac;border-radius:2cqw;padding:1.6cqw 2cqw}
    #plainTitle .study-tools .study-blank{background:#12686e;color:white;min-height:14cqw;padding-inline:1cqw;font-size:min(4cqw,22px);white-space:nowrap}
    #plainTitle .study-kana{position:absolute;top:2.4%;left:41%;z-index:2;padding:1.3cqw 2cqw;background:#fffef7;color:#18436b;border:1px solid #629291;font:bold 3.3cqw system-ui;border-radius:5cqw;cursor:pointer}
    #plainTitle .study-kana[aria-pressed=true]{background:#12686e;color:white}
    #plainTitle rt,.study-dialog rt{font-size:.58em}
    #plainTitle .study-links{display:flex;gap:2cqw;margin:2cqw 0}
    #plainTitle .study-links button{flex:1;margin:0;padding:2cqw 0}
    #plainTitle .study-picture{width:100%;display:block;background:#ebf8fd;border-radius:2cqw;margin:2cqw 0}
    .study-dialog{box-sizing:border-box;width:min(94vw,510px);max-height:94dvh;padding:18px;border:1px solid #b89552;border-radius:18px;background:#fffdf6;color:#133554;font:600 clamp(14px,3.9vw,18px)/1.55 system-ui;overscroll-behavior:contain}
    .study-dialog::backdrop{background:#061837ad}
    .study-dialog h2{color:#113b60;font-size:1.24em;margin:0 0 10px}
    .study-dialog p{margin:8px 0}
    .study-dialog button,.study-dialog a,.study-dialog select{box-sizing:border-box;border:1px solid #357779;border-radius:10px;padding:9px 6px;background:#fff;color:#125b63;font:inherit;cursor:pointer;text-decoration:none;text-align:center}
    .study-dialog .primary{display:block;background:#116d71;color:white;width:100%;margin:10px 0}
    .study-dialog .exit{float:right;margin-left:8px;padding:3px 11px}
    .study-dialog .choices{display:grid;grid-template-columns:1fr 1fr;gap:7px}
    .study-dialog button:disabled{opacity:.5}
    .study-dialog svg,.study-dialog img{display:block;width:100%;background:#e4f4f8;border-radius:12px}
    .study-dialog .orders{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}
    .study-dialog .orders button{min-height:42px;font-size:.94em}
    .study-dialog .orders [aria-pressed=true]{background:#12686e;color:white}
    .study-dialog .orders [aria-pressed=true]::before{content:"✓ "}
    .study-dialog.blank-screen[open]{
      position:fixed;inset:0;margin:0;width:100%;height:100dvh;max-width:none;max-height:none;
      padding:max(8px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(10px,env(safe-area-inset-left));
      border:0;border-radius:0;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr);
      gap:8px;overflow:hidden;align-items:center
    }
    .blank-screen .exit{grid-area:1/1;place-self:start end;position:relative;z-index:2;margin:6px;min-height:38px}
    .blank-main{grid-area:1/1;align-self:stretch;min-width:0;min-height:0;display:grid;grid-template-rows:minmax(0,1fr) auto;grid-template-columns:minmax(0,1fr);position:relative}
    .blank-main .blank-streak[role=status],.map-sheet .blank-streak[role=status]{
      position:absolute;z-index:4;pointer-events:none;white-space:nowrap;
      display:flex;align-items:center;gap:.32em;padding:.42em .85em;
      background:linear-gradient(120deg,#12385d,#056a70);color:white;
      border:2px solid #ffcf67;border-radius:2em;box-shadow:0 3px 8px #12385d33;
      font:800 clamp(14px,3.8vw,20px)/1.15 system-ui,sans-serif;
    }
    .blank-streak.single[role=status]{font-size:clamp(18px,5vw,25px)}
    .blank-main .blank-streak.incorrect[role=status]{background:#ffe1eb;border-color:#eea1b8;color:#922745}
    .blank-streak[role=status] > b{font-size:clamp(39px,10.75vw,54px);font-weight:900;color:#ffdc80;line-height:.84}
    .map-sheet .blank-streak[role=status]{position:static;width:fit-content;margin:8px auto}
    .blank-main p{margin:0 0 6px}
    .blank-controls{padding-top:6px}
    .blank-main .atlas{grid-area:1/1;overflow:auto;overscroll-behavior:contain;touch-action:none;border-radius:12px;background:#e4f4f8;container-type:size;min-height:0;display:grid;grid-template:100% / 100%;place-items:safe center}
    .blank-main .atlas svg{width:calc(min(100cqw,100cqh,600px) * var(--blank-scale,1));max-width:none;touch-action:none}
    .blank-screen .blank-main .atlas-lens{
      grid-area:1/1;position:relative;z-index:2;margin:6px;padding:0;display:grid;place-items:center;
      width:42px;height:42px;min-height:42px;touch-action:manipulation;line-height:1;
      background:#fffef8;color:#0d5263;border:1px solid #6fabb2;border-radius:50%;box-shadow:0 2px 4px #113a5824
    }
    .blank-main .atlas-lens::before{content:attr(data-sign);font:800 17px/18px system-ui;border:2px solid currentColor;
      border-radius:50%;width:19px;height:19px;text-align:center;transform:translate(-2px,-2px)}
    .blank-main .atlas-lens::after{content:"";position:absolute;width:11px;height:4px;border-radius:4px;background:currentColor;transform:translate(9px,9px) rotate(45deg)}
    .blank-main .atlas-bottom-left{place-self:end start}
    @media(max-width:767px) and (orientation:portrait){
      html:lang(ja) .blank-screen .blank-main .atlas-lens{grid-column:1/-1}
    }
    @media(max-aspect-ratio:1/1),(max-width:479px){
      .blank-main .blank-pick .blank-streak{bottom:calc(100% + 51px)}
    }
    .blank-main .blank-pick{display:flex;gap:8px;align-items:center;margin:8px 0 0}
    .blank-controls .subjects,.blank-controls .race-row{display:flex;gap:6px;align-items:center;margin-bottom:5px}
    .blank-controls .subjects{margin:5px 0 0}
    .blank-controls .subjects button{flex:1;padding:6px 2px;min-height:36px}
    .blank-controls .subjects [aria-pressed=true]{background:#143c64;color:white;border-color:#143c64}
    .blank-controls .race-row{margin-top:5px;justify-content:space-between;font-size:.88em;font-variant-numeric:tabular-nums}
    .blank-controls .race-row button{display:flex;align-items:center;gap:6px;background:white;color:#143c64;border-color:#8097a6;padding:5px 7px;min-height:36px;white-space:nowrap}
    .blank-controls .race span{display:flex;align-items:center;justify-content:space-between;gap:4px;min-width:4em;padding:3px 5px;box-sizing:border-box;border-radius:20px;background:#536779;color:white;font:800 .9em/1.2 system-ui}
    .blank-controls .race span::before{content:"";width:1em;height:1em;background:white;border-radius:50%}
    .blank-controls .race[aria-checked=true]{background:#e2f6f1;border-color:#116d71}
    .blank-controls .race[aria-checked=true] span{background:#116d71;flex-direction:row-reverse}
    .blank-controls .race-info{text-align:right;line-height:1.2;white-space:nowrap}
    .race-row button.reset-best{margin:3px 0 0 auto;padding:3px 6px;min-height:28px;font-size:12px;color:#943e2b;border-color:#cf917a;background:#fffdf6}
    .race-row button.reset-best:disabled{opacity:.55;cursor:default}
    .race-row button.reset-best[hidden]{display:none}
    .blank-controls .race-row{container-type:inline-size}
    @container (max-width:290px){
      .blank-controls .race-row .race{flex-direction:column;gap:2px;font-size:12px}
    }
    .blank-controls .race-clock{font-weight:800;color:#116d71}
    .blank-controls .blank-pick select:disabled{opacity:1;color:#133554;-webkit-text-fill-color:#133554;appearance:none}
    .blank-main .blank-controls,.blank-controls .answer-history{min-width:0}
    .answer-history header{flex:none;display:grid;justify-items:end;align-content:center;max-width:50%;padding:0 9px 0 4px;line-height:1.25;text-align:right}
    .answer-history strong{font-size:clamp(11px,3.2vw,13px);white-space:nowrap;color:#365f68}
    .blank-screen .answer-history header [role=status]{max-width:100%;min-width:0;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .blank-screen .answer-history [role=status]{font-size:.8em;min-height:0;text-align:right;color:#12686e}
    .blank-screen .answer-history [data-miss]{color:#a33d21}
    .answer-window{display:flex;align-items:center;overflow:hidden;background:#edf7f6;border:1px solid #9ec8c5;border-radius:11px}
    .answer-mask{flex:1;min-width:0;overflow:hidden;mask-image:linear-gradient(to right,black 72%,transparent);-webkit-mask-image:linear-gradient(to right,black 72%,transparent)}
    .answer-track{display:flex;align-items:center;gap:8px;padding:0 8px;height:clamp(48px,7dvh,80px);white-space:nowrap}
    .answer-track span{flex:none;padding:.45em .7em;border-radius:8px;font-size:.96em;font-weight:700;line-height:1.15;background:white;color:#15465c;border:1px solid #c8e2de}
    .answer-track span:first-child{background:#116d71;color:white;border-color:#116d71}
    .answer-track small{font-size:.74em;font-weight:500;margin-top:2px}
    @media(max-height:490px) and (min-width:480px){
      .answer-track{height:38px}
      .answer-track span{font-size:.9em;padding:.18em .5em}
    }
    @media(max-width:359px){.blank-main .blank-streak[role=status]{padding-inline:.48em}}
    .blank-pick > b{margin-left:auto}
    .blank-pick{container-type:inline-size;position:relative}
    .blank-pick .blank-streak{width:max-content;bottom:calc(100% + 12px);translate:-50% 0;white-space:nowrap}
    @media (max-aspect-ratio:1/1), (max-width:479px){
      .blank-controls{display:flex;flex-direction:column}
      .blank-main .blank-pick{order:-1;margin:6px 0}
    }
    @media (min-aspect-ratio:1/1) and (min-width:480px) and (min-height:560px){
      .blank-screen .blank-main .blank-pick{order:0;margin-top:106px}
    }
    @media (min-aspect-ratio:1/1) and (min-width:480px) and (max-height:559px){
      .blank-pick .blank-streak{left:auto!important;right:calc(100% + 24px);translate:none;font-size:14px}
    }
    .blank-screen .blank-pick select{
      flex:1;min-width:0;min-height:42px;padding:3px 21px;text-align:center;text-align-last:center;
      appearance:none;-webkit-appearance:none;
      background-image:linear-gradient(45deg,transparent 50%,#103b60 50%),linear-gradient(135deg,#103b60 50%,transparent 50%);
      background-position:right 13px center,right 8px center;background-size:5px 5px;background-repeat:no-repeat;
      font-size:clamp(20px,9cqi,30px);font-weight:800;line-height:1.2;
      color:#103b60;background-color:#fff4cf;border:2px solid #c88c24
    }
    :lang(en) .blank-pick select{font-size:clamp(16px,6.5cqi,26px)}
    @media (max-width:767px) and (orientation:portrait){
      /* The Japanese picker row excludes the 40px close button and 6px gap. */
      html:lang(ja) .blank-screen .blank-pick select{max-width:max(190px,calc(50% + 20px))}
      html:lang(en) .blank-screen .blank-pick select{max-width:max(205px,calc(50% - 3px))}
    }
    .blank-pick option{font-size:16px;color:#103b60;background:white}
    @keyframes blankPromptBlink{
      0%,100%{color:#103b60;background-color:#fff4cf}
      50%{color:#9a4016;background-color:#fff}
    }
    @media(prefers-reduced-motion:no-preference){
      .blank-screen .blank-pick select:enabled{animation:blankPromptBlink 1.8s ease-in-out infinite}
    }
    .blank-pick .zoom{min-width:44px}
    /* Raise the buttons only in the sea below the Izu islands. */
    .blank-screen footer{grid-area:1/1;place-self:end;position:relative;bottom:clamp(0px,min(25% - 125px,50% - min(28vw,168px) - 130px),90px);z-index:2;display:grid;gap:8px;margin:6px;pointer-events:none}
    .blank-screen footer button{pointer-events:auto;font-size:14px;font-weight:750;line-height:1.2;min-width:72px;min-height:34px;padding:2px 6px;white-space:nowrap}
    @media(max-width:619px), (max-height:540px) {
      .blank-screen footer{gap:5px}
      .blank-screen footer button{font-size:12px;min-width:0;padding-inline:4px}
    }
    @media(max-height:860px) and (min-width:440px) and (max-width:600px), (max-height:740px) and (max-width:439px), (max-height:540px) {
      .blank-screen footer{display:flex;bottom:0;gap:4px}
      .blank-main .atlas:not(.magnified) svg{width:min(100cqw,100cqh - 48px,600px);margin-bottom:48px}
    }
    .blank-screen footer .back-title{background:#ffdf88;color:#102d50;border-color:#dfae47}
    .blank-screen footer .blank-full-reset{background:#fbe0e8;color:#813653;border-color:#d997ae}
    .study-dialog.blank-screen.blank-dark footer .blank-full-reset{background:#624151;color:#ffe5ee;border-color:#c38ba2}
    .blank-screen footer .blank-reset{background:#fffdf6;color:#943e2b;border-color:#c77961}
    .study-dialog.blank-screen .blank-main .atlas.magnified svg{margin-bottom:88px}
    .blank-screen .orders button{padding-block:5px}
    @media(max-height:740px){
      .study-dialog.blank-screen[open]{font-size:14px;line-height:1.3;gap:4px}
      .blank-screen .blank-pick{margin:2px 0}
      .blank-screen .orders button{min-height:36px}
    }
    @media(min-aspect-ratio:1/1) and (min-width:480px){
      .blank-main{grid-template-columns:minmax(0,1fr) clamp(250px,30vw,420px);grid-template-rows:minmax(0,1fr);gap:16px}
      .blank-main .blank-controls{grid-area:1/2;padding:2px 4px 8px}
    }
    @media(max-height:490px) and (min-width:480px){
      .study-dialog.blank-screen[open]{font-size:13px}
      .blank-main .blank-controls{padding:0}
      .blank-controls .subjects button,.blank-controls .race-row button{min-height:30px;padding-block:3px}
      .blank-controls .subjects,.blank-controls .race-row{margin-bottom:2px}
      .blank-screen .blank-pick>*{padding-block:6px}
      .blank-screen .orders{gap:3px;margin-top:2px}
      .blank-screen .orders button{min-height:32px}
    }

    .study-dialog .atlas path{cursor:pointer}
    .study-dialog .atlas path:focus-visible{fill:#eeb447}
    .blank-controls .area-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-top:5px;container-type:inline-size}
    .blank-screen .area-grid button{min-width:0;min-height:clamp(32px,4.8dvh,43px);padding:3px 1px;line-height:1.15;font-size:clamp(12px,3.6cqi,16px);word-break:keep-all;background:#f3faf9;color:#124568}
    .blank-screen .area-grid button[aria-pressed=true]{background:#ffde88;color:#163758;border-color:#ce9124;box-shadow:inset 0 0 0 1px #ce9124}
    .blank-screen .blank-pick .round-results{background:#fff4ce;color:#774310;border-color:#dfaf48;flex:1}
    @media(max-height:600px){.blank-controls .area-grid{gap:2px;margin-top:3px}.blank-screen .area-grid button{min-height:27px;padding-block:1px;font-size:11px}}
    .race-row .round-tools{display:flex;align-items:center;gap:6px;margin-left:auto;white-space:nowrap}
    .blank-controls .race-row .options{justify-content:center;font-weight:700;background:#f3faf9;color:#124568}
    .race-row .misses{font-weight:700;color:#98461f}
    .map-sheet{box-sizing:border-box;width:min(94vw,410px);max-height:91dvh;overflow:auto;border:1px solid #a4bfbd;border-radius:18px;background:#fffdf6;color:#153754;padding:18px;font:600 15px/1.55 system-ui,sans-serif}
    .blank-screen > .quiz-ripple{z-index:5!important}
    .blank-screen .round-summary{position:fixed;z-index:6;margin:auto;box-shadow:0 0 0 150vmax #102d5066}
    .blank-screen .area-grid.choose-next{position:relative;z-index:7;background:#fffdf6;box-shadow:0 0 0 4px #fffdf6;border-radius:8px}
    @media(max-height:490px){
      .blank-screen .round-summary{padding:8px 12px;font-size:14px;line-height:1.25}
      .round-summary header{margin-bottom:2px;font-size:17px}
      .round-summary .scoreline{padding:2px 0}
      .round-summary .wide,.round-summary .record{padding:5px;margin:4px 0 0}
      .round-summary .blank-streak[role=status]{margin:3px auto;padding:2px 10px}
    }
    .map-sheet::backdrop{background:#102d5066}
    .map-sheet header,.map-sheet .scoreline{display:flex;justify-content:space-between;align-items:center;gap:6px}
    .map-sheet header{font-size:20px;margin-bottom:12px}
    .map-sheet button{font:inherit;background:white;color:#105e63;padding:8px;border:1px solid #91b9b7;border-radius:10px;cursor:pointer}
    .map-sheet header button{padding:0;width:36px;height:36px}
    .map-sheet .pairs{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:8px 0}
    .map-sheet .primary,.map-sheet [aria-pressed=true]{color:white;background:#116d71}
    .map-sheet .wide{width:100%;margin-top:8px}
    .map-sheet .scoreline{border-bottom:1px solid #c7dcda;padding:6px 0}
    .map-sheet .record{color:#985000;background:#fff1c4;text-align:center;border-radius:10px;padding:8px}
    .map-sheet small{display:block;margin-top:10px;color:#486275}
    @media(max-height:420px) and (min-width:480px){
      .blank-controls .answer-track{height:34px}
      .blank-controls .race-info{font-size:11px}
    }
    @media(max-height:360px) and (min-width:480px){
      .blank-screen .blank-controls .orders button{min-height:27px;padding-block:2px}
      .blank-screen .blank-pick select{min-height:34px;padding-block:0}
      .blank-screen .blank-controls .reset-best{min-height:24px;padding:1px 5px}
      .blank-screen .blank-controls .race-info small{display:inline;margin-left:5px}
      .blank-screen .race-clock{display:inline}
      .blank-screen .answer-history [role=status]{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    }
    /* Keep the order choices in a single row. */
    html:lang(ja) .blank-screen .orders{
      grid-template-columns:1fr 1fr 1.1fr 1.9fr 1.9fr;gap:4px;container-type:inline-size
    }
    html:lang(ja) .blank-screen .orders button{
      min-width:0;padding-inline:1px;font-size:clamp(12px,3.55cqi,16px);
      line-height:1.15;white-space:nowrap;font-weight:700
    }
    @container (max-width:510px){
      html:lang(ja) .blank-screen .orders [aria-pressed=true]::before{content:none}
    }
    @container (max-width:319px){
      html:lang(ja) .blank-screen .orders button{white-space:normal;word-break:keep-all}
    }
    @media(max-width:767px) and (orientation:portrait){
      .blank-screen .race-row button.reset-best:disabled{display:none}
      .blank-screen .blank-controls .subjects,.blank-screen .blank-controls .race-row{margin-block:0}
      @media(max-height:740px){
        .blank-screen .answer-track{height:40px}
        .blank-screen .answer-track span{padding-block:.28em}
      }
    }
    .study-dialog.blank-screen .blank-controls :is(.subjects,.orders){margin-block:3px 0}
    .study-dialog.blank-screen .blank-controls :is(.subjects,.orders) button{
      min-height:28px;padding-block:1px;line-height:1.1;border-radius:7px
    }
    .study-dialog select{max-width:70%}
    .study-dialog small{display:block;font-size:.82em}
    .study-dialog [role=status]{color:#a33d21;min-height:1.6em}
    .blank-screen .blank-controls .race-row{gap:3px;white-space:nowrap}
    .blank-screen .blank-controls .race-row .round-tools{flex-direction:row;gap:4px}
    html .blank-screen .blank-controls .race-row button:is(.race,.quick-audio,.options){
      flex-direction:row;white-space:nowrap;max-width:none;min-width:0;gap:2px;
      padding:2px 4px;min-height:36px;justify-content:center;font-size:12px
    }
    .blank-screen .race svg{width:20px;height:20px;flex:none}
    .blank-screen .blank-controls .race-row .race-info:not([hidden]){display:flex;align-items:center;gap:6px}
    .blank-screen .blank-controls .race-row button.reset-best{margin:0}
    @container(max-width:540px){
      .blank-screen .blank-controls .race-row .race-info :is(small,.reset-best){display:none}
      .blank-screen .blank-controls .race-row .race-clock{font:700 13px/1.1 system-ui;font-variant-numeric:tabular-nums}
      .blank-screen .blank-controls .race-row .round-tools{font-size:12px}
      .blank-screen .blank-controls .race-row .race span{min-width:3.6em;padding:3px;gap:2px}
      .blank-screen .blank-controls .race-row .quick-tone{min-width:34px}
    }
    @container(max-width:300px){
      html .study-dialog.blank-screen .blank-controls .race-row button.quick-switch{font-size:0;gap:0;min-width:30px}
      html .study-dialog.blank-screen .blank-controls .race-row button.options{font-size:0;gap:0;min-width:30px}
      .blank-screen .race-row button.options::before{content:"☰";font-size:17px}
    }
    @container(max-width:345px){
      html .blank-screen .blank-controls .race-row button:is(.race,.quick-audio,.options){padding-inline:2px;font-size:11px}
      .blank-screen .blank-controls .race-row .race span{min-width:3em;justify-content:center}
      .blank-screen .blank-controls .race-row .race span::before{display:none}
      .blank-screen .blank-controls .race-row .round-tools{gap:2px;font-size:11px}
      .blank-screen .blank-controls .race-row .race-clock{font-size:11px}
    }
    `;
    style.textContent+=`
    /* Keep the night switch beside the stopwatch inside the existing row. */
    .study-dialog.blank-screen .race-row button.blank-night{justify-content:center;gap:2px;padding:2px 4px;min-height:36px;font:700 11px system-ui}
    .study-dialog .blank-night svg{width:16px;height:16px;background:none;flex:none}
    @container(max-width:420px){
      .study-dialog.blank-screen .blank-controls .race-row button:is(.race,.blank-night,.quick-audio,.options){padding-inline:2px;font-size:11px}
      .study-dialog.blank-screen .race-row .race span{min-width:0;padding:3px}
      .study-dialog.blank-screen .race-row .race span::before{display:none}
      .study-dialog.blank-screen .race-row .race svg{width:16px}
      .study-dialog.blank-screen .race-row .quick-tone{min-width:27px}
    }
    @container(max-width:365px){
      html .study-dialog.blank-screen .blank-controls .race-row button.options{font-size:0;min-width:28px}
      .blank-screen .race-row button.options::before{content:"☰";font-size:17px}
      .study-dialog.blank-screen .race-row .race-info .race-clock{font-size:11px}
    }
    .study-dialog.blank-screen.blank-dark,.map-sheet.blank-dark{background:#101a2b;color:#e6f0fa;color-scheme:dark}
    .blank-screen.blank-dark .atlas,.blank-screen.blank-dark .atlas svg{background:#081527}
    .blank-dark .atlas path[data-code]{fill:#344e69;stroke:#a2c7df}
    .blank-dark .atlas path[fill="#51bba0"]{fill:#38bba5;stroke:#133b4c}
    .blank-dark .atlas path[fill="#cbdce2"]{fill:#1b3046;stroke:#465c72}
    .blank-dark .atlas rect{fill:#14273e;stroke:#a1c6db}
    .blank-dark .atlas text{fill:#f0f8ff}
    .blank-dark .atlas line{stroke:#a1c6db}
    .study-dialog.blank-screen.blank-dark button,.map-sheet.blank-dark button,.blank-dark .answer-track span{background:#20354b;color:#edf5fc;border-color:#57748b}
    .study-dialog.blank-screen.blank-dark button:is([aria-pressed=true],[aria-checked=true]),.map-sheet.blank-dark :is(.primary,[aria-pressed=true]),.blank-dark .answer-track span:first-child{background:#10686b;color:white;border-color:#5dcebc;box-shadow:none}
    .blank-dark .blank-night svg{color:#ffdd83}
    .blank-dark .answer-window{background:#16283b;border-color:#3c5c72}
    .blank-dark .answer-history strong,.blank-dark .answer-history header [role=status],.map-sheet.blank-dark small{color:#bcd7ea}
    .blank-screen.blank-dark .blank-pick select,.blank-screen.blank-dark .blank-pick option{animation:none;background:#302d29;color:#ffe3a2;-webkit-text-fill-color:#ffe3a2;border-color:#e5ad56}
    .blank-screen.blank-dark .blank-pick select:enabled{appearance:auto;-webkit-appearance:auto;padding-inline:4px}
    .blank-dark .race-row .race-clock{color:#8ee5d7}
    .study-dialog.blank-dark.blank-screen :is(.blank-reset,.reset-best,.misses),.blank-dark .answer-history header [data-miss]{color:#ffb792;border-color:#bc775e}
    .study-dialog.blank-dark.blank-screen :is(.back-title,.round-results),.map-sheet.blank-dark .record{color:#ffe3a2;background:#443725;border-color:#c9994c}
    .blank-screen.blank-dark .area-grid.choose-next{background:#101a2b;box-shadow:0 0 0 4px #101a2b}
`;
    style.textContent+=`
    .study-dialog.blank-screen .blank-controls .orders {
      display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;container-type:inline-size
    }
    .study-dialog.blank-screen .blank-controls .orders button {
      min-width:0;padding-inline:1px;font-size:clamp(11px,3.2cqi,16px);overflow-wrap:anywhere;white-space:normal
    }
    .study-dialog.blank-screen .blank-controls .orders [aria-pressed=true]::before{content:none}
    .study-dialog.blank-screen .blank-controls .orders:has([data-order=kana]) {
      grid-template-columns:repeat(6,minmax(0,1fr))
    }
    .study-dialog.blank-screen .blank-controls .orders:has([data-order=kana]) button {
      font-size:clamp(10px,3.25cqi,16px);letter-spacing:-.035em;word-break:keep-all
    }`;
    document.head.append(style);
    const stage=root.querySelector('.pt-stage');
    stage.insertAdjacentHTML('beforeend',`<div class="study-tools"><div class="study-caption">${t('シンプル機能','Simple mode')}</div><button class="study-blank" type="button">${t('白地図で<br>腕試し','Blank<br>map')} ›</button></div>`);
    stage.querySelector('.study-blank').onclick=()=>blank();
    dlg=document.createElement('dialog');
    dlg.className='study-dialog';
    document.body.append(dlg);
    if (!en) setupKana(stage);
  }
  function open(title,html,blankScreen=false) {
    dlg.classList.toggle('blank-screen',blankScreen);
    dlg.classList.toggle('blank-dark',blankScreen && !!state.blankNight);
    dlg.innerHTML=`<button class="exit" aria-label="${t('閉じる','Close')}">×</button>${blankScreen?'':`<h2>${title}</h2>`}${html}`;
    if (blankScreen) dlg.querySelector('.blank-main').prepend(dlg.querySelector('.exit'));
    dlg.querySelector('.exit').onclick=()=>dlg.close();
    dlg.setAttribute('aria-label',title);
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop=0;
  }
  function clockText(ms) {
    const tenths=Math.floor(ms/100);
    return Math.floor(tenths/600)+':'+String(Math.floor(tenths/10)%60).padStart(2,'0')+'.'+tenths%10;
  }
  const areas=[t('全国','Japan'),t('北海道・東北','Hokkaido & Tohoku'),t('関東','Kanto'),t('中部','Chubu'),
    t('近畿','Kinki'),t('中国','Chugoku'),t('四国','Shikoku'),t('九州・沖縄','Kyushu & Okinawa'),t('復習','Review')];
  const areaOf=c=>1+[7,14,23,30,35,39,47].findIndex(end=>+c<=end);
  const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const blankMelody = window.quizCorrect?.create('_blank');
  function playBlankCorrect(streak) {
    if (state.blankSound) window.__jpqPlayMelody(blankMelody, streak);
  }
  let audio;
  function chime(notes) {
    if (state.blankSound) playChime(notes);
  }
  const missNotes=[330,247];
  function playChime(notes) {
    try {
      if (!audio || audio.state==='closed') audio = new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state==='suspended'||audio.state==='interrupted') audio.resume().catch(()=>{});
      notes.forEach((hz,i)=>{
        const osc=audio.createOscillator(), gain=audio.createGain(), at=audio.currentTime+i*.095;
        osc.frequency.value=hz;
        gain.gain.setValueAtTime(0,at);
        gain.gain.linearRampToValueAtTime(.055,at+.012);
        gain.gain.exponentialRampToValueAtTime(.0001,at+.22);
        osc.connect(gain).connect(audio.destination);
        osc.start(at);osc.stop(at+.23);
      });
    } catch { /* Sound is optional on devices without Web Audio. */ }
  }
  function sheet(title,content,results=false) {
    const panel=document.createElement('dialog');
    panel.className=dlg.classList.contains('blank-dark')?'map-sheet blank-dark':'map-sheet';
    panel.setAttribute('aria-label',title);
    panel.innerHTML=`<header><strong>${title}</strong><button aria-label="${t('閉じる','Close')}">×</button></header>${content}`;
    panel.querySelector('button').onclick=()=>panel.close();
    panel.onclose=()=>panel.remove();
    if (results && window.showBlankResults) window.showBlankResults(dlg,panel);
    else {
      document.body.append(panel);
      panel.showModal();
    }
    return panel;
  }
  // Find the closest free label slot, keeping the pin visible in dense areas.
  function mapLabels(svg,list,name,numbered=false) {
    svg.querySelector('.map-labels')?.remove();
    if (!list.length) return;
    const points=list.map(c=>window.__jpqCapitalPair(c)[2]);
    const reserved=numbered?points:codes.map(c=>window.__jpqCapitalPair(c)[2]);
    const boxes=[], lines=[], tags=[];
    list.forEach((c,i)=>{
      const [x,y]=points[i], text=name(c);
      const w=numbered?32:Math.ceil(text.length*(en?14:22))+12, h=30;
      let slot;
      for(let r=0;!slot && r<1500;r+=10) {
        for(let a=0;a<24;a++) {
          const angle=a*Math.PI/12;
          const u=x+r*Math.cos(angle), v=y+r*Math.sin(angle);
          if(u<w/2+2 || u>998-w/2 || v<17 || v>983) continue;
          if(boxes.some(b=>Math.abs(b.u-u)<(b.w+w)/2+3 && Math.abs(b.v-v)<h+3)) continue;
          if(reserved.some(([px,py])=>Math.abs(px-u)<w/2+8 && Math.abs(py-v)<h/2+8)) continue;
          slot={u,v,w};break;
        }
      }
      if(!slot) return;
      boxes.push(slot);
      const {u,v}=slot;
      lines.push(`<path d="M${x} ${y}L${u} ${v}" stroke="#23455d" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="#ff7900" stroke="white"/>`);
      tags.push(`<rect x="${u-w/2}" y="${v-h/2}" width="${w}" height="${h}" rx="7" fill="white" stroke="#296b73"/><text x="${u}" y="${v+7}" text-anchor="middle" font-size="21" font-weight="700" fill="#113454">${text}</text>`);
    });
    svg.insertAdjacentHTML('beforeend',`<g class="map-labels" pointer-events="none" aria-hidden="true">${lines.join('')}${tags.join('')}</g>`);
  }
  function printMap(list,capital,answers) {
    const title=(capital?t('県庁所在地','Capitals'):t('都道府県','Prefectures'))+' ・ '+(answers?t('解答','Answers'):t('白地図','Worksheet'));
    const frame=document.createElement('iframe');
    frame.style.cssText='position:fixed;left:-200vw;top:0;width:800px;height:1120px;border:none';
    frame.title=title;
    document.querySelector('#map-print')?.remove();
    frame.id='map-print';
    document.body.append(frame);
    const doc=frame.contentDocument;
    doc.open();
    doc.write(`<!doctype html><meta charset="UTF-8"><title>${title}</title><style>
      @page{size:A4 portrait;margin:10mm}body{margin:0;color:#153754;font:10pt sans-serif}
      header{display:flex;align-items:center;justify-content:space-between}strong{font-size:16pt}
      svg{display:block;margin:auto;width:158mm;height:158mm}
      section{display:grid;grid-template-columns:repeat(4,1fr);gap:0 4mm}
      div{border-bottom:1px solid #8399a8;line-height:8mm}b{display:inline-block;width:7mm}
      footer{font-size:8pt;margin-top:2mm}</style>
      <header><strong>${title}</strong>${t('名前','Name')} ____________________</header>
      <svg viewBox="0 0 1000 1000">${codes.map(c=>`<path d="${pref(c).d}" fill="white" stroke="${list.includes(c)?'#334b60':'#bcc9d3'}" stroke-width="1.6"/>`).join('')}</svg>
      <section>${list.map((c,i)=>`<div><b>${i+1}</b>${answers?(capital?pref(c).capital:pref(c).name):''}</div>`).join('')}</section>
      <footer>${t('地図','Map')} · Geolonia / Wikipedia (GFDL) · https://sao8-quiz.github.io/japan/</footer>`);
    doc.close();
    mapLabels(doc.querySelector('svg'),list,c=>list.indexOf(c)+1,true);
    frame.contentWindow.focus();
    frame.contentWindow.print();
  }
  // Cumulative counts alone cannot establish the order of past attempts.
  // Within the saved round, misses for a question always precede its one correct answer.
  function initBlankStats() {
    if (state.blankRecent) return;
    const recent=state.blankRecent={places:{},capitals:{}};
    const subject=state.blankSubject==='capitals'?'capitals':'places';
    const filled=subject==='places'?state.blank:state.blankCapitals;
    for (const c of codes) {
      const misses=state.mapRound?.wrong?.[c] || 0;
      if (filled[c] || misses) {
        recent[subject][c]=('0'.repeat(Math.min(10,misses))+(filled[c]?'1':'')).slice(-10);
      }
    }
    save();
  }
  function isWeak(history) {
    if (!history) return false;
    const correct=history.split('1').length-1;
    return correct*10 < history.length*9;
  }
  function weakText() {
    const labels={
      ja:['苦手のみ','各問題の直近10回の正答率が90％未満なら出題。10回未満は回答済みの分で判定します。','この範囲に直近10回の正答率が90％未満の問題はありません。未回答は対象外です。'],
      en:['Weak only','Practice questions below 90% over the last 10 attempts per question, or all attempts if fewer.','No questions below 90% in the last 10 attempts in this area. Unanswered questions are excluded.'],
      'zh-TW':['只練弱項','只練最近10次正確率低於90%的題目。未滿10次按實際次數計算。','這個範圍沒有最近10次正確率低於90%的題目。未作答的不計。'],
      'zh-CN':['只练弱项','只练最近10次正确率低于90%的题目。不足10次按实际次数计算。','这个范围没有最近10次正确率低于90%的题目。未作答的不计。'],
      ko:['약점만','최근 최대 10회 정답률이 90% 미만인 문제만 다시 풀기','이 지역에는 최근 최대 10회 정답률이 90% 미만인 문제가 없습니다. 풀지 않은 문제는 제외됩니다.'],
      es:['Difíciles','Practica las preguntas con menos del 90 % de aciertos en los últimos 10 intentos o los que lleves.','En esta zona no hay preguntas con menos del 90 % de aciertos en los últimos 10 intentos. Las preguntas sin responder no cuentan.']
    };
    return labels[document.documentElement.lang] || labels[en?'en':'ja'];
  }
  function startBlankRound(subject,mode,enabled,area=0,review=[]) {
    // A review is a temporary subset. Keep its original scope across nested reviews and reloads.
    const previous=state.mapRound;
    const origin=area>=8 ? (previous?.area>=8 ? previous.origin : previous?.area) : undefined;
    state.mapRound={area,review,wrong:{},origin};
    const capital=subject==='capitals';
    state.blankSubject=subject;
    state.blankTimers[subject]={enabled};
    state[capital?'blankCapitals':'blank']={};
    state[capital?'capitalBlankMode':'blankMode']=mode;
    state[capital?'capitalBlankOrder':'blankOrder']=blankOrder(mode,capital);
    save();
    blank();
  }
  function setupBlankZoom(svg,button,regionCodes) {
    const atlas=svg.parentElement;
    const lenses=atlas.parentElement.querySelectorAll('.atlas-lens');
    let scale=1, pinch=null, pan=null, safari=null;
    function anchorAt(x,y) {
      const box=svg.getBoundingClientRect();
      return {scale,x:(x-box.left)/box.width,y:(y-box.top)/box.height};
    }
    function zoom(next,x,y,anchor) {
      atlas.style.removeProperty('grid-template');
      svg.style.removeProperty('margin');
      svg.style.removeProperty('place-self');
      scale=Math.min(4,Math.max(1,next));
      svg.style.setProperty('--blank-scale',scale);
      atlas.classList.toggle('magnified',scale>1);
      const label=scale>1?t('地図を元の大きさに戻す','Reset map zoom'):t('地図を拡大','Zoom in');
      button.textContent=scale>1?'−':'＋';
      button.setAttribute('aria-label',label);
      for (const lens of lenses) {
        lens.dataset.sign=scale>1?'−':'+';
        lens.setAttribute('aria-label',label);
      }
      if (scale===1) {
        atlas.scrollTo(0,0);
        return;
      }
      if(!anchor)return;
      const after=svg.getBoundingClientRect();
      atlas.scrollBy(after.left+anchor.x*after.width-x,after.top+anchor.y*after.height-y);
    }
    function centered(next) {
      const view=atlas.getBoundingClientRect();
      const x=view.left+view.width/2,y=view.top+view.height/2;
      zoom(next,x,y,anchorAt(x,y));
    }
    let following=!!regionCodes;
    // Fit all selected prefectures, including remote islands. Leave room for floating controls.
    function fitRegion() {
      if(!following || !atlas.clientWidth || !atlas.clientHeight) return;
      const rect=atlas.getBoundingClientRect(), w=atlas.clientWidth,h=atlas.clientHeight;
      const side=Math.min(w,h,600);
      // Tokyo's mainland lies within the other six prefectures' combined bounds.
      // Omit its offshore islands from the fit, keeping them available by panning.
      const kanto=regionCodes.includes('13') && regionCodes.includes('08');
      const boxes=regionCodes.filter(code=>!kanto || code!=='13')
        .map(code=>svg.querySelector('[data-code="'+code+'"]').getBBox());
      const left=Math.min(...boxes.map(b=>b.x)), top=Math.min(...boxes.map(b=>b.y));
      const width=Math.max(...boxes.map(b=>b.x+b.width))-left;
      const height=Math.max(...boxes.map(b=>b.y+b.height))-top;
      const avoid=[...lenses,...dlg.querySelectorAll('footer button')].map(el=>{
        const r=el.getBoundingClientRect();
        return {x:r.left-rect.left-5,y:r.top-rect.top-5,right:r.right-rect.left+5,bottom:r.bottom-rect.top+5};
      }).filter(b=>b.right>0 && b.bottom>0 && b.x<w && b.y<h);
      // Search from the largest fit down, preferring a centered position.
      function positions(space) {
        const steps=Math.ceil(space/16), points=[space/2];
        for(let i=1;i<=steps;i++) points.push(space/2*(1-i/steps),space/2*(1+i/steps));
        return points;
      }
      function layout(){
        const max=Math.min(4*side/1000,(w-14)/width,(h-14)/height);
        if(kanto){
          // Keep the map controls clear.
          const above=Math.max(0,...avoid.filter(a=>a.y<h/2).map(a=>a.bottom));
          const below=Math.min(h,...avoid.filter(a=>a.y>=h/2).map(a=>a.y));
          const centeredHeight=2*Math.min(h/2-above,below-h/2);
          const available=Math.min(below-above,Math.max(centeredHeight,h*.53));
          const k=Math.min(max,Math.max(side/1000,available/height));
          const center=Math.min(below-height*k/2,Math.max(above+height*k/2,h/2));
          return {x:w/2-(left+width/2)*k,y:center-(top+height/2)*k,k};
        }
        for(let k=max;k>=side/1000;k*=.97){
          const xs=positions(Math.max(0,w-14-width*k)),ys=positions(Math.max(0,h-14-height*k));
          for(const dy of ys) for(const dx of xs){
            const x=7+dx-left*k, y=7+dy-top*k;
            if(!boxes.some(b=>avoid.some(a=>x+b.x*k<a.right && x+(b.x+b.width)*k>a.x &&
                y+b.y*k<a.bottom && y+(b.y+b.height)*k>a.y))) return {x,y,k};
          }
        }
        return {x:(w-width*max)/2-left*max,y:(h-height*max)/2-top*max,k:max};
      }
      const {x,y,k}=layout();
      zoom(k*1000/side);
      // Supply extra sea at the edges when centering a region on the edge of the SVG.
      svg.style.placeSelf='start';
      atlas.style.gridTemplate= Math.ceil(Math.max(h,h-y,1000*k+Math.max(0,y)))+'px / '+Math.ceil(Math.max(w,w-x,1000*k+Math.max(0,x)))+'px';
      svg.style.margin=[y,w-x-1000*k,h-y-1000*k,x].map(n=>Math.max(0,n)+'px').join(' ');
      atlas.scrollTo(Math.max(0,-x),Math.max(0,-y));
    }
    const toggleZoom=()=>{
      following=false;
      if(scale>1) zoom(1);
      else if(regionCodes){following=true;fitRegion()}
      else centered(2.4);
    };

    button.onclick=toggleZoom;
    for (const lens of lenses) lens.onclick=toggleZoom;
    zoom(1);

    fitRegion();
    const observer=new ResizeObserver(()=>{
      if (!atlas.isConnected) {observer.disconnect();return}
      fitRegion();
    });
    observer.observe(atlas);

    // Own both gestures within the atlas, including a second finger joining a drag.
    function gesture(event) {
      const [a,b]=event.touches;
      if (event.type==='touchcancel' || !a) {
        pinch=pan=safari=null;
        return;
      }
      if (b || pinch || event.type==='touchmove') {
        if (event.cancelable) event.preventDefault();
      }
      if (!b) {
        pinch=null;
        if (pan && event.type==='touchmove' && scale>1) {
          if(Math.hypot(pan.x-a.clientX,pan.y-a.clientY)>1) following=false;
          atlas.scrollBy(pan.x-a.clientX,pan.y-a.clientY);
        }
        pan={x:a.clientX,y:a.clientY};
        return;
      }
      following=false;
      pan=null;
      const x=(a.clientX+b.clientX)/2, y=(a.clientY+b.clientY)/2;
      const distance=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
      if (!pinch || event.type!=='touchmove') {
        pinch={...anchorAt(x,y),distance:Math.max(1,distance)};
      } else {
        zoom(pinch.scale*distance/pinch.distance,x,y,pinch);
      }
    }
    for (const type of ['touchstart','touchmove','touchend','touchcancel']) {
      atlas.addEventListener(type,gesture,{passive:false});
    }
    // WebKit may report a native gesture instead of two touch points.
    for (const type of ['gesturestart','gesturechange','gestureend']) {
      atlas.addEventListener(type,event=>{
        event.preventDefault();
        if(type==='gestureend'){safari=null;return}
        if(pinch) return;
        following=false;
        const view=atlas.getBoundingClientRect();
        const x=event.clientX || view.left+view.width/2, y=event.clientY || view.top+view.height/2;
        if(type==='gesturestart' || !safari) safari=anchorAt(x,y);
        if(type==='gesturechange' && event.scale>0) zoom(safari.scale*event.scale,x,y,safari);
      },{passive:false});
    }
  }
  function blank() {
    const capital=state.blankSubject==='capitals';
    const subject=capital?'capitals':'places';
    const timers=state.blankTimers ||= {};
    const timer=timers[subject] ||= {enabled:false};
    const mapKey=capital?'blankCapitals':'blank';
    const orderKey=capital?'capitalBlankOrder':'blankOrder';
    const modeKey=capital?'capitalBlankMode':'blankMode';
    initBlankStats();
    const stats=state.blankRecent[subject];
    const [weakLabel,weakHint,weakEmpty]=weakText();
    const weakArea=9;
    areas[weakArea]=weakLabel;
    function recordAttempt(c,ok) {
      stats[c]=((stats[c] || '')+(ok?'1':'0')).slice(-10);
      save();
    }
    const round=state.mapRound ||= {area:0,wrong:{}};
    const missCount=()=>Object.values(round.wrong).reduce((sum,n)=>sum+n,0);
    const filled=state[mapKey];
    const prompt=c=>capital?pref(c).capital:pref(c).name;
    const modes = {
      north:t('北から','North first'), south:t('南から','South first'), kana:'50音順',
      random:t('完全ランダム','Shuffle all'), region:t('地域ランダム','By region')
    };
    const list=(state[orderKey] || codes).filter(c=>round.area>=8?round.review.includes(c):!round.area || areaOf(c)===round.area);
    const todo=list.filter(c=>!filled[c]);
    open(t('白地図で腕試し','Blank map'),`
      <div class="blank-main">
      <div class="atlas"><svg viewBox="0 0 1000 1000">${codes.map(c=>`<path d="${pref(c).d}" data-code="${c}" fill="${filled[c]?'#51bba0':(!round.area || round.area>=8 || list.includes(c))?'white':'#cbdce2'}" stroke="#597897" stroke-width="1.7" tabindex="0" role="button" aria-label="${t('地図の区画','Map area')} ${+c}"/>`).join('')}</svg></div>
      <button type="button" class="atlas-lens atlas-bottom-left" data-sign="+" aria-label="${t('地図を拡大','Zoom in')}"></button>
      <div class="blank-controls">
      <p class="blank-pick"><select aria-label="${capital?t('県庁所在地','Capital'):t('都道府県','Prefecture')}"></select><button class="round-results" hidden>${t('結果','Results')}</button> <button class="zoom">＋</button> <b></b></p>
      <section class="answer-history">
        <div class="answer-window"><div class="answer-mask"><div class="answer-track" role="log" aria-labelledby="answer-heading"></div></div>
          <header><strong id="answer-heading">${capital?t('正解した県庁所在地','Capitals filled in'):t('正解した都道府県','Places filled in')}</strong><span role="status"></span></header>
        </div>
      </section>
      <div class="race-row">
      <button type="button" class="blank-night" role="switch" aria-label="${t('ナイトモード','Night mode')}" title="${t('ナイトモード','Night mode')}">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20.8 14.2A9.5 9.5 0 0 1 9.8 3.1A9.6 9.6 0 1 0 20.8 14.2Z"/></svg><span></span>
      </button>
        <button type="button" class="race" role="switch" aria-checked="${timer.enabled}" aria-label="${t('タイムトライアル','Time trial')}" title="${t('タイムトライアル','Time trial')}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="14" r="8.5"/><path d="M10 2h4m-2 0v3m6 3 2-2m-8 8 3-4"/></svg><span aria-hidden="true">${timer.enabled?'ON':'OFF'}</span></button>
        ${en?'':'<button class="quick-audio quick-switch" type="button" role="switch" aria-label="効果音"></button><button class="quick-audio quick-tone" type="button" aria-live="polite"></button>'}
        <div class="round-tools">
        <span class="misses"></span>
        <button class="options" aria-label="${t('メニュー','Menu')}">${t('メニュー','Menu')}</button>
        </div>
        <div class="race-info"><div class="race-clock" role="timer"></div><small><span></span> <span class="best"></span></small>
          <button type="button" class="reset-best">${t('ベストをリセット','Reset best')}</button>
        </div>
      </div>
      <div class="subjects">
        <button data-subject="places" aria-pressed="${!capital}">${t('都道府県','Prefectures')}</button>
        <button data-subject="capitals" aria-pressed="${capital}">${t('県庁所在地','Capitals')}</button>
      </div>
      <div>
      <div class="orders">${Object.entries(modes).map(([key,label])=>
        `<button data-order="${key}" aria-pressed="${round.area!==weakArea && key===(state[modeKey] || 'north')}">${label.replace('ランダム','<wbr>ランダム')}</button>`).join('')}
        <button type="button" class="weak-only" title="${weakHint}" aria-pressed="${round.area===weakArea}">${weakLabel}</button></div></div>
      <div class="area-grid" role="group" aria-label="${t('地域を選んでスタート','Start a new round')}">
        ${areas.slice(0,8).map((name,i)=>`<button type="button" data-area="${i}" aria-pressed="${i===round.area}">${name.replace('・','・<wbr>').replace(' & ',' &<wbr> ')}</button>`).join('')}
      </div>
      </div>
      <footer><button type="button" class="blank-reset">${t('リセット','Reset')}</button><button class="back-title">${t('タイトルへ','Back to title')}</button></footer>
      </div>`,true);
    dlg.querySelector('.back-title').onclick=()=>dlg.close();
    const select=dlg.querySelector('select'), svg=dlg.querySelector('svg'), msg=dlg.querySelector('[role=status]');
    for(const c of todo) select.add(new Option(prompt(c),c));
    const find=s=>dlg.querySelector(s);
    const names=[t('非表示','Off'),t('都道府県','Prefectures'),t('県庁所在地','Capitals')];
    const history=(state.blankHistory ||= {})[subject] ||= [];
    const refreshLabels=()=>mapLabels(svg,state.labelMode?list.filter(c=>filled[c]):[],
      c=>state.labelMode===2?pref(c).capital:pref(c).name);
    refreshLabels();
    function restart(mode=state[modeKey] || 'north',area=round.area,review=round.review) {
      startBlankRound(subject,mode,timer.enabled,area,review);
    }
    const baseArea=round.area>=8 ? (round.origin ?? 0) : round.area;
    find('.weak-only').onclick=()=>{
      // Keep this set for retries, even when scores improve mid-round.
      const weak=codes.filter(c=>(!baseArea || areaOf(c)===baseArea) &&
        isWeak(stats[c]));
      if (!weak.length) {
        sheet(weakLabel,`<p>${weakEmpty}</p>`);
        return;
      }
      restart(undefined,weakArea,weak);
    };
    function replayScope() {
      // Older saved reviews have no origin. Resume with all 47 prefectures.
      restart(undefined,baseArea,[]);
    }
    function showFeedback(panel) {
      const badge=document.createElement('span');
      badge.className='blank-streak';
      badge.setAttribute('role','status');
      if (round.streak < 2) {
        badge.classList.add('single');
        badge.classList.toggle('incorrect',round.streak===0);
        badge.textContent=round.streak ? t('正解！','Correct!') : t('不正解','Incorrect');
      } else {
        const number=document.createElement('b');
        number.textContent=round.streak;
        badge.append(number,t('連続正解！','in a row!'));
      }
      if (panel) {
        // The completion dialog covers the map on the last answer.
        panel.querySelector('header').after(badge);
      } else {
        select.after(badge);
        badge.style.left=(select.offsetLeft+select.offsetWidth/2)+'px';
      }
      if (!motion() || !badge.animate) {
        if (!panel) setTimeout(()=>badge.remove(),1250);
        return;
      }
      const frames=[
        {opacity:0,transform:'translateY(9px) scale(.78)',offset:0},
        {opacity:1,transform:'scale(1.06)',offset:.14},
        {opacity:1,transform:'scale(1)',offset:.24}
      ];
      if (!panel) frames.push({opacity:1,transform:'scale(1)',offset:.72},
        {opacity:0,transform:'translateY(-9px)',offset:1});
      const animation=badge.animate(frames,{duration:1250,easing:'linear'});
      if (!panel) animation.onfinish=()=>badge.remove();
    }
    function summary() {
      const misses=missCount(), pct=Math.round(100*list.length/(list.length+misses));
      const line=(a,b)=>`<div class="scoreline"><span>${a}</span><strong>${b}</strong></div>`;
      const panel=sheet(t(`${list.length}問クリア！`,`${list.length} completed!`),`
        ${areas[round.area]} · ${names[capital?2:1]}
        ${timer.elapsed?line(timer.partial?t('参考タイム','Practice time'):t('タイム','Time'),clockText(timer.elapsed)):''}
        ${line(t('ミス','Mistakes'),misses)}
        ${line(t('正答率','Accuracy'),pct+'%')}
        ${round.record && state.blankBest[subject]===timer.elapsed?'<p class="record">★ '+t('自己ベスト更新！','New personal best!')+'</p>':''}
        <button class="wide view">${t('地図を見る','View map')}</button>
        <button class="wide again">${t('もう一度','Play again')}</button>`,true);
      if (window.blankShareLink) panel.querySelector('.view').before(window.blankShareLink({
        game:'japan',area:areas[round.area],subject:names[capital?2:1],
        total:list.length,misses,accuracy:pct,time:timer.elapsed?clockText(timer.elapsed):'',practice:timer.partial
      }));
      panel.querySelector('.view').onclick=()=>panel.close();
      panel.querySelector('.again').onclick=()=>{
        panel.close();
        if (round.area===weakArea) restart();
        else replayScope();
      };
      return panel;
    }
    dlg.querySelectorAll('[data-area]').forEach(button=>{
      button.onclick=()=>restart(undefined,Number(button.dataset.area),[]);
    });
    function syncQuick(){
      if(en)return;
      const toggle=find('.quick-switch'),tone=find('.quick-tone');
      const on=!!state.blankSound;
      toggle.setAttribute('aria-checked',String(on));
      toggle.innerHTML='<i aria-hidden="true">'+(on?'🔊':'🔇')+'</i>'+(on?'ON':'OFF');
      const current=blankMelody.label(true);
      tone.innerHTML='<i aria-hidden="true">♪</i> '+blankMelody.current();
      tone.title='正解音 '+current+'（タップで正解音を変更）';
      tone.setAttribute('aria-label',tone.title);
    }
    if(!en){
      syncQuick();
      find('.quick-switch').onclick=()=>{
        state.blankSound=!state.blankSound;
        save();syncQuick();playBlankCorrect();
      };
      find('.quick-tone').onclick=()=>{
        blankMelody.selectTone(blankMelody.current()%blankMelody.tones.length+1);
        syncQuick();
        window.__jpqPlayMelody(blankMelody);
      };
    }
    find('.options').onclick=()=>{
      const panel=sheet(t('白地図メニュー','Map menu'),`
        <button class="wide sound"></button>
        <button class="wide labels"></button>
        <div class="pairs"><button data-print="0">${t('白地図を印刷','Print worksheet')}</button><button data-print="1">${t('解答を印刷','Print answers')}</button></div>
        <small>${t('印刷範囲','Print area')} · ${areas[round.area]} / ${names[capital?2:1]}</small>
        <h3>${t('直近のタイム','Recent times')} · ${names[capital?2:1]}</h3>
        ${history.map(h=>`<div class="scoreline"><span>${areas[h.area]} ${h.partial?t('（参考）','(practice)'):''}</span><span>${t('ミス','Misses')} ${h.misses}</span><strong>${clockText(h.time)}</strong></div>`).join('') || t('まだ記録はありません','No times yet')}
        <small>${t('地域別・復習・途中からの計測は参考記録です。','Regional rounds, reviews and late starts count as practice.')}</small>
        <button class="wide primary done">${t('地図に戻る','Return to map')}</button>`);
      const sound=panel.querySelector('.sound'), labels=panel.querySelector('.labels');
      if (timer.enabled && !best.parentElement.getClientRects().length) {
        const record=best.parentElement.cloneNode(true);
        sound.before(record);
        if (!resetBest.hidden && !resetBest.disabled) {
          const clear=resetBest.cloneNode(true);
          clear.className='wide';
          clear.onclick=()=>{
            resetBest.click();
            if (resetBest.disabled) { record.querySelector('.best').textContent='—'; clear.remove(); }
          };
          record.after(clear);
        }
      }
      function sync() {
        const label=blankMelody?.label(state.blankSound) ?? (state.blankSound?'ON':'OFF');
        sound.textContent=(state.blankSound?'🔊 ':'🔇 ')+t('効果音','Sound')+'　'+label;
        sound.setAttribute('aria-pressed',!!state.blankSound);
        syncQuick();
        labels.textContent=t('正解した場所の表示','Solved labels')+'　'+names[state.labelMode||0];
      }
      sync();
      sound.onclick=()=>{
        state.blankSound=blankMelody?.next(state.blankSound) ?? !state.blankSound;
        save();
        sync();
        playBlankCorrect();
      };
      labels.onclick=()=>{state.labelMode=((state.labelMode||0)+1)%3;refreshLabels();save();sync();};
      panel.querySelectorAll('[data-print]').forEach(b=>b.onclick=()=>printMap(codes.filter(c=>list.includes(c)),capital,b.dataset.print==='1'));
      panel.querySelector('.done').onclick=()=>panel.close();
    };
    if(window.hybridNight) state.blankNight=window.hybridNight.active;
    const night=dlg.querySelector('.blank-night');
    function syncNight(){
      const active=!!state.blankNight;
      dlg.classList.toggle('blank-dark',active);
      night.setAttribute('aria-checked',String(active));
      night.querySelector('span').textContent=active?'ON':'OFF';
    }
    night.onclick=()=>{state.blankNight=!state.blankNight;window.hybridNight?.set(state.blankNight);syncNight();save()};
    syncNight();
    const race=dlg.querySelector('.race'), clock=dlg.querySelector('.race-clock');
    const best=dlg.querySelector('.best');
    const resetBest=dlg.querySelector('.reset-best');
    resetBest.onclick=()=>{
      const time=state.blankBest[subject];
      if (!time) return;
      const mode=capital?t('県庁所在地','Capitals'):t('都道府県','Prefectures');
      if (!window.confirm(t(`「${mode}」のベスト記録（${clockText(time)}）を本当に消しますか？`,
                            `Delete your best time for ${mode} (${clockText(time)})?`))) return;
      delete state.blankBest[subject];
      save();
      best.textContent='—';
      resetBest.disabled=true;
    };
    dlg.querySelectorAll('[data-subject]').forEach(button=>{
      button.onclick=()=>{
        if (subject===button.dataset.subject) return;
        const next=button.dataset.subject;
        const nextMode=state[next==='capitals'?'capitalBlankMode':'blankMode'] || 'north';
        timers[subject]={enabled:timer.enabled};
        state[mapKey]={};
        startBlankRound(next,nextMode,timer.enabled,round.area>=8?0:round.area);
      };
    });
    let frame;
    function tick() {
      if (!dlg.open || !clock.isConnected || !timer.start) return;
      clock.textContent=clockText(Math.max(0,performance.timeOrigin+performance.now()-timer.start));
      frame=requestAnimationFrame(tick);
    }
    function showTimer() {
      race.setAttribute('aria-checked',String(timer.enabled));
      race.querySelector('span').textContent=timer.enabled?'ON':'OFF';
      clock.parentElement.hidden=!timer.enabled;
      if (!timer.enabled) return;
      const partial=round.area!==0 || round.hinted || timer.partial || (!timer.start && !timer.elapsed && count(filled)>0);
      resetBest.hidden=!!partial;
      resetBest.disabled=!state.blankBest[subject];
      best.previousElementSibling.textContent=partial?t('参考','Partial'):t('ベスト','Best');
      best.textContent=partial?'':state.blankBest[subject]?clockText(state.blankBest[subject]):'—';
      clock.textContent=timer.elapsed?clockText(timer.elapsed):select.options.length?'0:00.0':'—';
      if (timer.start) tick();
    }
    showTimer();
    race.onclick=()=>{
      cancelAnimationFrame(frame);
      timer.enabled=!timer.enabled;
      delete timer.start;
      if (!timer.elapsed) delete timer.partial;
      save();
      showTimer();
    };
    function finish(at) {
      cancelAnimationFrame(frame);
      const elapsed=Math.max(1,at-timer.start);
      timer.elapsed=elapsed;
      delete timer.start;
      if (!timer.partial && (!state.blankBest[subject] || elapsed<state.blankBest[subject])) {
        state.blankBest[subject]=elapsed;
        round.record=true;
      }
      history.unshift({area:round.area,partial:timer.partial,time:elapsed,misses:missCount()});
      history.splice(5);
      showTimer();
    }
    function markCapital(code) {
      const [x,y]=window.__jpqCapitalPair(code)[2];
      const dot=document.createElementNS(svg.namespaceURI,'circle');
      dot.setAttribute('cx',x);
      dot.setAttribute('cy',y);
      dot.setAttribute('r','7');
      dot.setAttribute('fill','#ff7900');
      dot.setAttribute('stroke','white');
      dot.setAttribute('stroke-width','2.5');
      dot.setAttribute('pointer-events','none');
      dot.setAttribute('aria-hidden','true');
      svg.append(dot);
    }
    if (capital) codes.filter(c=>filled[c]).forEach(markCapital);
    const track=dlg.querySelector('.answer-track');
    let slide;
    function addAnswer(code,animate=false) {
      const chip=document.createElement('span');
      chip.textContent=prompt(code);
      if (capital) {
        const place=document.createElement('small');
        place.textContent=pref(code).name;
        chip.append(place);
      }
      const previous=track.firstElementChild;
      const move=animate && !matchMedia('(prefers-reduced-motion: reduce)').matches;
      const left=move && previous ? previous.getBoundingClientRect().left : 0;
      slide?.cancel();
      track.prepend(chip);
      if (move) {
        // Start at the current visual position even when answers arrive mid-slide.
        const offset=previous ? left-previous.getBoundingClientRect().left : -chip.offsetWidth;
        slide=track.animate([{transform:'translateX('+offset+'px)'},{transform:'translateX(0)'}],
          {duration:420,easing:'cubic-bezier(.2,.75,.3,1)'});
      }
    }
    // Older saves use true instead of the answer number. Use question order for those.
    const rank=c=>filled[c]===true?0:filled[c];
    (state[orderKey] || codes).filter(c=>filled[c]).sort((a,b)=>rank(a)-rank(b)).forEach(c=>addAnswer(c));
    function update() {
      dlg.querySelector('.blank-pick > b').textContent=count(filled)+'/'+list.length;
      find('.misses').textContent=t('ミス ','Misses ')+missCount();
      if (!select.options.length) {
        select.hidden=true;
        const results=find('.round-results');
        results.hidden=false;
        results.onclick=summary;
        msg.textContent=t('クリア！','Complete!');
      }
    }
    update();
    select.onchange=()=>{delete msg.dataset.miss;msg.textContent='';};
    dlg.querySelector('.blank-reset').onclick=replayScope;
    window.addBlankReset?.(find('.blank-reset'),()=>{
      state.blank={};
      state.blankCapitals={};
      state.blankRecent={places:{},capitals:{}};
      state.blankBest={};
      state.blankHistory={};
      state.blankTimers={};
      // Rebuild the current round without carrying over misses or review questions.
      replayScope();
    });
    setupBlankZoom(svg,find('.zoom'),round.area>=1 && round.area<=7 ? list : null);
    dlg.querySelectorAll('[data-order]').forEach(button=>{
      button.onclick=()=>round.area===weakArea ? restart(button.dataset.order,baseArea,[]) : restart(button.dataset.order);
    });
    function guess(event) {
      // Compare input timestamps across reloads, excluding rendering and storage work.
      const at=performance.timeOrigin+event.timeStamp;
      const path=event.target;
      const c=path.dataset.code, target=select.value;
      if (!c || !target) return;
      delete msg.dataset.miss;
      if (filled[c]) {msg.textContent=prompt(c);return;}
      if (timer.enabled && !timer.start) {
        timer.partial=!!(round.area || round.hinted || count(filled)>0);
        timer.start=at;
        tick();
      }
      find('.blank-streak')?.remove();
      if (c!==target) {
        round.streak=0;
        showFeedback();
        round.wrong[target]=(round.wrong[target]||0)+1;
        update();
        chime(missNotes);
        recordAttempt(target,false);
        msg.dataset.miss=true;
        msg.textContent=t('もう一度！','Try another spot.');
        if(motion()) path.animate([{fill:'#fb9884'},{fill:getComputedStyle(path).fill}],450);
        return;
      }
      if (timer.start && select.options.length===1) finish(at);
      filled[c]=count(filled)+1;
      if (capital) {
        markCapital(c);
        if(motion()) svg.lastElementChild.animate([{r:'0px'},{r:'12px'},{r:'7px'}],400);
      }
      refreshLabels();
      if(motion()) path.animate([{fill:'#fff4ae'},{fill:'#ffe692'},{fill:'#51bba0'}],480);
      round.streak=(round.streak || 0)+1;
      playBlankCorrect(round.streak);
      blankMelody?.ripple?.(svg,window.__jpqCapitalPair(c)[2]);
      recordAttempt(c,true);
      path.setAttribute('fill','#51bba0');
      msg.textContent='';
      addAnswer(c,true);
      const index=select.selectedIndex;
      select.remove(index);
      if(select.options.length) select.selectedIndex=index%select.options.length;
      update();
      showFeedback(select.options.length ? null : summary());
    }
    svg.onclick=guess;
    svg.onkeydown=e=>{if (['Enter',' '].includes(e.key)){e.preventDefault();guess(e);}};
  }
  function shuffle(items) {
    const a=items.slice();
    for(let i=a.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  function blankOrder(mode,capital) {
    if (mode==='kana') {
      const reading=capital?window.__jpqCapitalKana:c=>pref(c).kana;
      return codes.slice().sort((a,b)=>reading(a).localeCompare(reading(b),'ja'));
    }
    if (mode==='south') return codes.slice().reverse();
    if (mode==='random') return shuffle(codes);
    if (mode==='region') {
      // Use the same eight regions as the study guide, including Kyushu and Okinawa together.
      const groups=new Map();
      for (const c of codes) {
        const region=pref(c==='47'?'40':c).region;
        if (!groups.has(region)) groups.set(region,[]);
        groups.get(region).push(c);
      }
      return shuffle([...groups.values()]).flatMap(shuffle);
    }
    return codes.slice();
  }
  function practice(page) {
    const map=page.querySelector('.pt-region');
    const region=[...map.querySelectorAll('path')].map(path=>path.dataset.pref);
    const capital=region.length===1;
    const queue=shuffle(region);
    let right=0, index=0;
    function ask() {
      if (index===queue.length) {
        open(page.dataset.topic+' · '+right+' / '+queue.length,`<p>${t('最初の答えが正解だった数です。','First-try score.')}</p>
          <button class="primary">${t('もう一度練習する','Practice again')}</button><button class="back">${t('覚え方に戻る','Back to tips')}</button>`);
        dlg.querySelector('.primary').onclick=()=>practice(page);
        dlg.querySelector('.back').onclick=()=>dlg.close();
        return;
      }
      const code=queue[index];
      const clone=map.cloneNode(true);
      clone.querySelectorAll('.pt-name,line,circle').forEach(n=>n.remove());
      clone.querySelectorAll('path').forEach((n,i)=>n.setAttribute('fill',region[i]===code?'#ed8041':'#93c7bf'));
      const options=shuffle([code,...shuffle((capital?codes:region).filter(c=>c!==code)).slice(0,3)]);
      open(page.dataset.topic+'　'+(index+1)+' / '+queue.length,`
        <p>${capital?t('北海道の道庁所在地は？','What is the capital of Hokkaido?'):t('オレンジ色の都府県は？','Which prefecture is orange?')}</p>
        ${clone.outerHTML}<p role="status"></p><div class="choices"></div>`);
      let first=true;
      for(const c of options) {
        const button=document.createElement('button');
        button.textContent=capital?pref(c).capital:pref(c).name;
        dlg.querySelector('.choices').append(button);
        button.onclick=()=>{
          record(code,c===code,capital);
          const msg=dlg.querySelector('[role=status]');
          if (c!==code) {
            first=false;button.disabled=true;msg.textContent=t('もう一度考えよう。','Try again.');return;
          }
          if(first) right++;
          msg.textContent='✓ '+(capital?pref(c).capital:pref(c).name);
          index++;
          const next=document.createElement('button');
          next.className='primary';
          next.textContent=index===queue.length?t('結果を見る','Results'):t('次の問題','Next');
          next.onclick=ask;
          dlg.querySelector('.choices').replaceWith(next);
          next.focus();
        };
      }
      annotate(dlg);
    }
    ask();
  }
  const pictures=[
    ['02','カニのはさみ','Crab claws','陸奥湾をはさんで、西に津軽半島、東に下北半島。二つのはさみが向かい合います。','Tsugaru and Shimokita reach around Mutsu Bay from the west and east.',
     '<path d="M43 67L23 42Q0 45 6 9L19 24L34 11Q46 31 29 38M77 67L97 42Q120 45 114 9L101 24L86 11Q74 31 91 38M18 58L39 68L21 79M102 58L81 68L99 79"/><ellipse cx="60" cy="62" rx="29" ry="19"/><g fill="white"><circle cx="50" cy="53" r="4"/><circle cx="70" cy="53" r="4"/></g>'],
    ['10','翼を広げたツル','A flying crane','北側に広がる山地を翼に、南東に細く伸びた部分を首に見立ててみましょう。','Imagine the mountains as wings and the narrow southeast as the neck.',
     '<path d="M55 54L3 14L13 41L38 60L21 69L56 66L100 76L117 75L104 68L70 59L90 32L94 4Z"/>'],
    ['22','金魚','A goldfish','東の伊豆半島を頭、西の浜名湖の方を尾びれに見立ててみよう。駿河湾が深く切れ込んでいます。','Picture Izu as the head and Lake Hamana to the west as the tail. Look for the curve of Suruga Bay.',
     '<path d="M44 48L6 21L12 48L6 77Z M49 36L60 12L78 30Z"/><ellipse cx="74" cy="49" rx="38" ry="23"/><circle cx="96" cy="44" r="5" fill="white"/>'],
    ['39','大きな弓','A bow','海岸線は土佐湾を囲む弓のよう。西の足摺岬と東の室戸岬を線で結ぶと、弓の弦になります。','The coast curves around Tosa Bay. Connect Cape Ashizuri and Cape Muroto to draw the string.',
     '<path d="M5 68Q60 -28 115 68Q60 -10 5 68Z"/><path d="M5 68H115" stroke-width="1.5"/>']
  ];
  const pairs=[
    ['31','32','鳥取砂丘は東の鳥取県。出雲大社は西の島根県。日本海沿いを東から西へたどりましょう。','Tottori’s sand dunes lie east of Shimane’s Izumo Taisha shrine.'],
    ['10','09','西の群馬県は長野県と、東の栃木県は茨城県と接しています。どちらも海のない県です。','Gunma borders Nagano to the west. Tochigi borders Ibaraki to the east. Both are landlocked.'],
    ['18','17','北へ細く伸びる能登半島が石川県。南西へ海岸が続き、若狭湾に面するのが福井県です。','Find the Noto Peninsula in Ishikawa. Follow the coast southwest to Wakasa Bay in Fukui.'],
    ['45','46','九州の南、太平洋に面する東側が宮崎県。二つの半島が鹿児島湾を囲む西側が鹿児島県です。','Miyazaki faces the Pacific in the east. Two peninsulas frame Kagoshima Bay to the west.'],
    ['24','25','三重県の津市は伊勢湾の西岸。滋賀県の大津市は琵琶湖の南西岸。海なら津、湖なら大津です。','Tsu in Mie faces Ise Bay. Otsu in Shiga sits on Lake Biwa. Think sea for Tsu and lake for Otsu.']
  ];
  function outline(code,x,color,city=false) {
    const {name,bbox:[l,u,r,b],d,capital}=pref(code);
    const scale=Math.min(144/(r-l),110/(b-u));
    const [px,py]=window.__jpqCapitalPair(code)[2];
    return `<g transform="translate(${x} 64) scale(${scale}) translate(${-(l+r)/2} ${-(u+b)/2})">
      <path d="${d}" fill="${color}"/>${city?`<circle cx="${px}" cy="${py}" r="${5/scale}" fill="#bf432b" stroke="white" stroke-width="${1.5/scale}"/>`:''}</g>
      <text x="${x}" y="144">${name}</text>${city?`<text x="${x}" y="166" fill="#9f352a">${capital}</text>`:''}`;
  }
  function picture(title,body,height=156) {
    return `<svg class="study-picture" role="img" aria-label="${title}" viewBox="0 0 350 ${height}" text-anchor="middle" font-size="17" font-weight="700" fill="#15395b">${body}</svg>`;
  }
  function prepare(reading) {
    const shape=t('形で覚える','Shape clues'), compare=t('見分け方','Compare pairs');
    const first=reading.querySelector('article');
    const initial=reading.querySelectorAll('article').length;
    function append(topic,body) {
      const article=document.createElement('article');
      article.hidden=true;article.dataset.topic=topic;
      article.innerHTML=body;reading.append(article);
    }
    append(shape,`<h2>${t('県の形、何に見える？','What shape do you see?')}</h2>`+
      pictures.map(([c,ja,eng,j,e,art])=>{
        const label=t(ja,eng);
        return `<h3>${pref(c).name} · ${label}</h3>`+picture(label,outline(c,87,'#139783')+
          `<g transform="translate(202 21)" stroke="#bc5228" stroke-width="3" fill="#f5964b" stroke-linejoin="round">${art}</g><text x="262" y="144">${label}</text>`)+`<p>${t(j,e)}</p>`;
      }).join(''));
    append(compare,`<h2>${t('似ている名前と隣り合う県','Names and neighbors')}</h2>`+
      pairs.map(([a,b,ja,eng])=>{
        const city=a==='24';
        const title=[a,b].map(c=>city?pref(c).capital:pref(c).name).join(t('と',' & '));
        return `<h3>${title}</h3>`+picture(title,outline(a,87,'#139783',city)+outline(b,262,'#eb9140',city),city?180:156)+`<p>${t(ja,eng)}</p>`;
      }).join(''));
    first.querySelector('h2').insertAdjacentHTML('afterend',`<div class="study-links"><button class="pt-practice-link">${shape} ›</button><button class="pt-practice-link">${compare} ›</button></div>`);
    first.querySelectorAll('.pt-practice-link').forEach((btn,i)=>btn.onclick=()=>{
      const jump=reading.parentElement.querySelector('select');
      jump.selectedIndex=initial+i;jump.dispatchEvent(new Event('change'));
    });
    reading.querySelectorAll('[data-map]').forEach(page=>{
      const btn=document.createElement('button');
      btn.className='pt-practice-link';
      btn.style.width='100%';
      btn.textContent=t(page.dataset.topic+'で練習する','Practice '+page.dataset.topic)+' ›';
      btn.onclick=()=>practice(page);
      page.querySelector('h2').after(btn);
    });
  }
  // Readings are bundled with the lessons so the switch also works offline.
  const readings = {
    "完全":"かんぜん", "混":"ま", "出題順":"しゅつだいじゅん",
    "白地図": "はくちず", "達成度": "たっせいど", "印刷": "いんさつ", "別": "べつ", "練習問題": "れんしゅうもんだい", "拡大": "かくだい",
    "登録": "とうろく", "後": "あと", "確認後": "かくにんご", "達成日": "たっせいび", "一度": "いちど", "出た": "でた",
    "出て": "でて", "形": "かたち", "読み": "よみ", "白": "しろ", "助": "たす", "最初": "さいしょ",
    "一時": "いちじ", "一緒": "いっしょ", "何回": "なんかい", "拡": "ひろ", "交": "まじ", "画": "が",
    "洋": "よう", "使": "つか", "方": "かた", "一": "いち", "問": "もん", "押": "お",
    "学習": "がくしゅう", "始": "はじ", "初": "はじ", "地図": "ちず", "光": "ひか", "都": "と",
    "道": "どう", "府": "ふ", "県": "けん", "名前": "なまえ", "下": "した", "選択": "せんたく",
    "肢": "し", "選": "えら", "答": "こた", "確": "たし", "正解": "せいかい", "豆": "まめ",
    "知識": "ちしき", "読": "よ", "間違": "まちが", "問題": "もんだい", "少": "すこ", "度": "ど",
    "出": "で", "進": "すす", "具合": "ぐあい", "見": "み", "画面": "がめん", "上部": "じょうぶ",
    "数": "かず", "連続": "れんぞく", "今": "いま", "並": "なら", "地域": "ちいき", "順": "じゅん",
    "全国": "ぜんこく", "不同": "ふどう", "挑": "いど", "近": "ちか", "覚": "おぼ", "文字": "もじ",
    "漢字": "かんじ", "入力": "にゅうりょく", "輪郭": "りんかく", "当": "あ", "海岸": "かいがん", "半島": "はんとう",
    "注目": "ちゅうもく", "旗": "き", "表示": "ひょうじ", "上": "うえ", "位置": "いち", "県庁": "けんちょう",
    "所在": "しょざい", "地": "ち", "苦手": "にがて", "復習": "ふくしゅう", "音別": "おんべつ", "一覧": "いちらん",
    "隠": "かく", "練習": "れんしゅう", "挑戦": "ちょうせん", "庁": "ちょう", "逆引": "ぎゃくび", "仙台": "せんだい",
    "市": "し", "宮城": "みやぎ", "県名": "けんめい", "別々": "べつべつ", "記録": "きろく", "購入": "こうにゅう",
    "版": "ばん", "音": "おと", "確認": "かくにん", "出題": "しゅつだい", "範囲": "はんい", "場所": "ばしょ",
    "結": "むす", "赤": "あか", "探": "さが", "候補": "こうほ", "絞": "しぼ", "自分": "じぶん",
    "何": "なん", "地方": "ちほう", "欄": "らん", "変": "か", "全": "ぜん", "効果": "こうか",
    "切": "き", "自動": "じどう", "昼": "ひる", "夜": "よる", "端末": "たんまつ", "設定": "せってい",
    "合": "あ", "習得": "しゅうとく", "得意": "とくい", "色": "いろ", "図鑑": "ずかん", "体験": "たいけん",
    "件": "けん", "縮小": "しゅくしょう", "小": "ちい", "元": "もと", "大": "だい", "戻": "もど",
    "言語": "げんご", "切替": "きりかえ", "英語": "えいご", "開": "ひら", "日英": "にちえい", "保存": "ほぞん",
    "解説": "かいせつ", "操作": "そうさ", "目次": "もくじ", "移": "うつ", "停止": "ていし", "再生": "さいせい",
    "再開": "さいかい", "前": "まえ", "次": "つぎ", "速": "はや", "秒": "びょう", "扱": "あつか",
    "右端": "みぎはし", "表紙": "ひょうし", "続": "つづ", "中": "なか", "間": "あいだ", "止": "と",
    "他": "ほか", "残": "のこ", "直": "なお", "消": "け", "各": "かく", "途中": "とちゅう",
    "経過": "けいか", "状態": "じょうたい", "先": "さき", "鍵": "かぎ", "緑": "みどり", "日": "ひ",
    "日本": "にほん", "語": "ご", "回数": "かいすう", "共通": "きょうつう", "黄色": "きいろ", "今日": "きょう",
    "分": "ぶん", "終": "お", "印": "しるし", "翌日": "よくじつ", "制限": "せいげん", "限定": "げんてい",
    "機能": "きのう", "教材": "きょうざい", "無料": "むりょう", "済": "ず", "桁": "けた", "目的": "もくてき",
    "楽": "たの", "聞": "き", "指": "ゆび", "二": "ふた", "目標": "もくひょう", "解": "と",
    "一部": "いちぶ", "土地": "とち", "名物": "めいぶつ", "行事": "ぎょうじ", "知": "し", "思": "おも",
    "浮": "う", "目": "め", "向": "む", "海": "うみ", "面": "めん", "長野": "ながの",
    "囲": "かこ", "大切": "たいせつ", "手": "て", "見立": "みた", "本州": "ほんしゅう", "北": "きた",
    "青森": "あおもり", "突": "つ", "動物": "どうぶつ", "身近": "みぢか", "道具": "どうぐ", "似": "に",
    "同": "おな", "声": "こえ", "今度": "こんど", "迷": "まよ", "見比": "みくら", "違": "ちが",
    "明日": "あす", "紙": "かみ", "書": "か", "地名": "ちめい", "埼玉": "さいたま", "組": "くみ",
    "七夕": "たなばた", "祭": "まつ", "何県": "なにけん", "逆": "ぎゃく", "考": "かんが", "点": "てん",
    "区名": "くめい", "行": "ぎょう", "都庁": "とちょう", "新宿": "しんじゅく", "区": "く", "表記": "ひょうき",
    "三重": "みえ", "津": "つ", "滋賀": "しが", "大津": "おおつ", "琵琶": "びわ", "湖": "みずうみ",
    "九州": "きゅうしゅう", "市名": "しめい", "沖縄": "おきなわ", "那覇": "なは", "四国": "しこく", "周": "しゅう",
    "右上": "みぎうえ", "時計": "とけい", "回": "まわ", "動": "うご", "北東": "ほくとう", "香川": "かがわ",
    "東": "ひがし", "徳島": "とくしま", "南": "みなみ", "高知": "こうち", "西": "にし", "愛媛": "えひめ",
    "食": "た", "四": "よん", "太平": "たいへい", "沿": "そ", "広": "ひろ", "福岡": "ふくおか",
    "置": "お", "出発": "しゅっぱつ", "東側": "ひがしがわ", "佐賀": "さが", "長崎": "ながさき", "大分": "おおいた",
    "宮崎": "みやざき", "南下": "なんか", "鹿児島": "かごしま", "真": "ま", "島": "しま", "忘": "わす",
    "中央": "ちゅうおう", "阿蘇": "あそ", "山": "やま", "熊本": "くまもと", "南西": "なんせい", "島々": "しまじま",
    "中国": "ちゅうごく", "列": "れつ", "端": "はし", "両側": "りょうがわ", "瀬戸": "せと", "内海": "ないかい",
    "本": "ほん", "線": "せん", "鳥取": "とっとり", "島根": "しまね", "岡山": "おかやま", "広島": "ひろしま",
    "上下": "じょうげ", "唱": "とな", "山口": "やまぐち", "関門": "かんもん", "海峡": "かいきょう", "渡": "わた",
    "砂丘": "さきゅう", "近畿": "きんき", "目印": "めじるし", "抱": "かか", "京都": "きょうと", "兵庫": "ひょうご",
    "京": "けい", "阪": "はん", "神": "しん", "大阪": "おおさか", "神戸": "こうべ", "三": "さん",
    "都市": "とし", "京阪神": "けいはんしん", "紀伊": "きい", "内陸": "ないりく", "奈良": "なら", "西側": "にしがわ",
    "和歌山": "わかやま", "中部": "ちゅうぶ", "大変": "たいへん", "側": "がわ", "福井": "ふくい", "石川": "いしかわ",
    "富山": "とやま", "新潟": "にいがた", "長": "なが", "能登": "のと", "岐阜": "ぎふ", "山梨": "やまなし",
    "愛知": "あいち", "静岡": "しずおか", "湾": "わん", "関東": "かんとう", "左": "ひだり", "北側": "きたがわ",
    "右": "みぎ", "群馬": "ぐんま", "栃木": "とちぎ", "茨城": "いばらき", "届": "とど", "東京": "とうきょう",
    "神奈川": "かながわ", "奥": "おく", "千葉": "ちば", "言": "い", "東北": "とうほく", "段": "だん",
    "一番": "いちばん", "秋田": "あきた", "岩手": "いわて", "山形": "やまがた", "横": "よこ", "東西": "とうざい",
    "福島": "ふくしま", "各段": "かくだん", "北海道": "ほっかいどう", "方角": "ほうがく", "稚内": "わっかない", "宗谷": "そうや",
    "岬": "みさき", "曲": "ま", "函館": "はこだて", "津軽": "つがる", "道庁": "どうちょう", "札幌": "さっぽろ",
    "中心": "ちゅうしん", "根室": "ねむろ", "納沙布": "のさっぷ", "着": "つ", "克服": "こくふく", "認定": "にんてい",
    "証": "しょう", "白地": "しろじ", "図": "ず", "腕試": "うでだめ", "閉": "と", "制覇": "せいは",
    "達成": "たっせい", "画像": "がぞう", "場合": "ばあい", "長押": "ながお", "区画": "くかく", "完成": "かんせい",
    "白紙": "はくし", "結果": "けっか", "陸奥": "みちのく", "下北": "しもきた", "翼": "つばさ", "山地": "さんち",
    "南東": "なんとう", "細": "ほそ", "伸": "の", "部分": "ぶぶん", "首": "くび", "金魚": "きんぎょ",
    "伊豆": "いず", "頭": "あたま", "浜名": "はまな", "尾": "お", "駿河": "するが", "深": "ふか",
    "弓": "ゆみ", "土佐": "とさ", "足摺": "あしずり", "室戸": "むろと", "弦": "げん", "出雲": "いずも",
    "大社": "たいしゃ", "接": "せっ", "若狭": "わかさ", "伊勢": "いせ", "西岸": "せいがん", "岸": "がん",
    "見分": "みわ", "隣": "とな", "出し": "だし", "出す": "だす", "一つ": "ひとつ", "一周": "いっしゅう",
    "一問": "いちもん", "二本": "にほん", "日本海": "にほんかい", "日本語": "にほんご", "三つ": "みっつ", "四つ": "よっつ",
    "陸奥湾": "むつわん", "琵琶湖": "びわこ", "浜名湖": "はまなこ", "阿蘇山": "あそさん", "県旗": "けんき", "真ん中": "まんなか",
    "時計回": "とけいまわ", "海岸線": "かいがんせん", "一日": "いちにち", "分け": "わけ", "消え": "きえ", "日本全国": "にほんぜんこく",
    "何に": "なにに", "何度": "なんど", "地図上": "ちずじょう", "大き": "おおき", "道庁所在地": "どうちょうしょざいち", "出雲大社": "いずもたいしゃ",
    "瀬戸内海": "せとないかい", "市区名": "しくめい", "一人": "ひとり", "何問": "なんもん", "県庁所在地": "けんちょうしょざいち", "都道府県": "とどうふけん",
    "都府県": "とふけん", "大好き": "だいすき", "学習中": "がくしゅうちゅう", "解説中": "かいせつちゅう", "二列": "にれつ"
  };
  let furigana=false;
  function setupKana(stage) {
    const btn=document.createElement('button');
    btn.className='study-kana';
    stage.append(btn);
    function set(on) {
      furigana=on;
      btn.textContent='ふりがな '+(on?'ON':'OFF');
      btn.setAttribute('aria-pressed',on);
      if (on) root.querySelectorAll('.pt-reading article:not([hidden])').forEach(annotate);
      else root.querySelectorAll('ruby[data-study]').forEach(r=>r.replaceWith(r.firstChild));
    }
    set(read('kana')===true);
    btn.onclick=()=>{
      set(!furigana);
      try {localStorage.setItem(prefix+'kana_v1',JSON.stringify(furigana));} catch {}
    };
  }
  const words=Object.keys(readings).sort((a,b)=>b.length-a.length);
  const pattern=new RegExp(words.join('|'),'g');
  function annotate(container) {
    if (en || !furigana || !words.length) return;
    const instruction=container.querySelector('.pt-map-instruction');
    if (instruction && instruction.firstChild.nodeType===3) {
      const span=document.createElement('span');
      span.append(instruction.firstChild);
      instruction.prepend(span);
    }
    const walk=document.createTreeWalker(container,NodeFilter.SHOW_TEXT);
    const texts=[];
    while(walk.nextNode()) if(!walk.currentNode.parentElement.closest('ruby,svg,button,select,.pt-pairs,[aria-hidden=true]')) texts.push(walk.currentNode);
    for (const node of texts) {
      const str=node.nodeValue;
      const parts=[];
      let offset=0;
      for(const match of str.matchAll(pattern)) {
        const word=match[0], ruby=document.createElement('ruby');
        ruby.dataset.study='';
        ruby.textContent=word;
        const rt=document.createElement('rt');
        rt.textContent=readings[word];ruby.append(rt);
        parts.push(str.slice(offset,match.index),ruby);
        offset=match.index+word.length;
      }
      if(parts.length) node.replaceWith(...parts,str.slice(offset));
    }
  }
  window.JapanStudy={record,mount,prepare,decorate:annotate,playMiss:()=>playChime(missNotes)};
})();
