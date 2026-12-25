// Character titles share the same right-hand catalogue as Mu.
(() => {
  const button=document.querySelector('#sanaSeries > summary, #rockSeriesToggle, #deepSeriesToggle, #museSeriesToggle');
  if(!button)return;
  const host=button.closest('details')||document.getElementById('deepSeriesPanel');
  if(!host)return;
  const mount=()=>window.mountQuizSeries(button,host);
  if(window.mountQuizSeries){mount();return;}
  const script=document.createElement('script');
  script.src=new URL('quiz-series.js?v=7',document.currentScript.src).href;
  script.onload=mount;
  document.head.append(script);
})();
