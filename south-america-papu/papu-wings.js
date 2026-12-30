(()=>{
  const art=document.getElementById('deepTitleArt'),actor=document.getElementById('deepActor');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function layer(host){
    const box=document.createElement('span');
    box.className='papu-flight';box.setAttribute('aria-hidden','true');host.append(box);
    return box;
  }
  function particle(box,x,y,wing){
    const p=document.createElement('i');
    if(wing){p.className='wing';p.append(document.createElement('b'))}
    else p.textContent='✦';
    p.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:-'+Math.random()*4+'s';
    box.append(p);return p;
  }
  function watch(target,host,active){
    let box;
    function update(){
      if(!active()){box?.remove();box=null;return}
      if(box)return;
      box=layer(host);
      [[12,35],[79,55],[60,17],[25,68],[52,74],[68,60],[42,56]].forEach(([x,y],i)=>particle(box,x,y,i<3));
    }
    new MutationObserver(update).observe(target,{attributes:true,attributeFilter:['class','data-look']});update();
  }
  watch(art,art.closest('.deep-art'),()=>art.classList.contains('morpho'));
  watch(actor,actor,()=>actor.dataset.look==='morpho');
  window.papuFlutter=target=>{
    if(reduced.matches)return;
    const box=layer(target===art?art.closest('.deep-art'):actor);
    for(let i=0;i<7;i++){
      const p=particle(box,43,60,true);
      p.style.animation='none';
      p.animate([{opacity:0},{opacity:1,offset:.15},{transform:'translate('+(i-3)*1.8+'em,-'+(5+Math.random()*6)+'em) rotate('+(i-3)*17+'deg)',opacity:0}],{duration:1200+i*75,fill:'both'});
    }
    setTimeout(()=>box.remove(),1800);
  };
})();
