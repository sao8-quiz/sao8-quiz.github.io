// Character titles share the same right-hand catalogue as Mu.
(() => {
  const button=document.querySelector('#sanaSeries > summary, #rockSeriesToggle, #deepSeriesToggle, #museSeriesToggle');
  if(!button)return;
  const host=button.closest('details')||document.getElementById('deepSeriesPanel');
  if(!host)return;
  const mount=()=>window.mountQuizSeries(button,host);
  if(window.mountQuizSeries){mount();return;}
  const script=document.createElement('script');
  script.src=new URL('quiz-series.js?v=album1',document.currentScript.src).href;
  script.onload=mount;
  document.head.append(script);
})();

/* Eight-game moderated community records. Load separately from the existing quiz logic. */
(()=>{
  const site=location.pathname.split('/')[1];
  if(!['japan-sana','europe-rock','asia-deep','south-america-papu'].includes(site)||window.__quizSharedLoading)return;
  window.__quizSharedLoading=true;
  const base=new URL('.',document.currentScript.src);
  const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('shared-records.css?v=mod7dd7f2',base).href;document.head.append(css);
  const js=document.createElement('script');js.src=new URL('shared-records.js?v=moderation1',base).href;js.async=true;document.head.append(js);
})();
