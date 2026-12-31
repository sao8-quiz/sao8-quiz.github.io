(()=>{
  const locale=new URLSearchParams(location.search).get('lang')||window.SAO8_LANG||document.documentElement.lang;
  const [name,caption]=(window.albumPlaces[locale]||window.albumPlaces.en)[6];
  const button=document.createElement('button');
  button.type='button';
  button.className='ta-series sana-trip';
  button.setAttribute('aria-haspopup','dialog');
  button.innerHTML='<img alt="" width="60" height="40"><span><strong></strong><br><span class="destination"></span></span><span aria-hidden="true">▶</span>';
  const style=document.createElement('style');
  style.textContent=`
    #quizSeriesBox button.sana-trip{display:flex;gap:6px;align-items:center;justify-content:space-between;text-align:start;background:#501737;color:#fff5df;border:1px solid #edc576;padding:5px;line-height:1.2}
    #sanaTitle #quizSeriesBox .sana-trip img{width:30%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:5px}
    #quizSeriesBox .sana-trip strong{color:#ffe19c}
    #quizSeriesBox .sana-trip .destination{font-size:.95em;overflow-wrap:anywhere}
  `;
  document.head.append(style);
  window.mountTravelPlayer({button,locale,trips:[{name,caption:()=>caption,poster:'sana-fuji.webp',src:'sana-fuji.mp4'}]});
})();
