// Main quiz only. Keep the map controls and the rest of the page stationary.
window.bindJapanMapGestures = function ({svg, layer, toggle, read, update, refresh, surface, accept, onTap, signal}) {
  const stage = surface || svg.parentElement;
  const active = {passive:false};
  const pointers = new Map();
  let start, safari, dragging = false, dirty = false, blockUntil = 0;
  const enabled = e => !toggle.hidden && (!accept || accept(e.target)) && !e.target.closest('button,a,input,select');
  const prevent = e => { if (e.cancelable) e.preventDefault(); };

  function anchor(x, y, distance = 1) {
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const pt = svg.createSVGPoint();
    pt.x = x; pt.y = y;
    return {x, y, point:pt.matrixTransform(matrix.inverse()), distance, zoom:read()};
  }
  function apply(from, to, ratio) {
    if (!from || !to) return;
    const z = from.zoom;
    const scale = Math.max(1, Math.min(4, z.scale * ratio));
    const bound = (n, size) => Math.min(0, Math.max(size * (1-scale), n));
    const tx = bound(to.point.x - (from.point.x-z.tx)*scale/z.scale, svg.viewBox.baseVal.width);
    const ty = bound(to.point.y - (from.point.y-z.ty)*scale/z.scale, svg.viewBox.baseVal.height);
    if (!dirty && !surface) layer.style.transition = 'none';
    dirty = true;
    update({tx, ty, scale});
  }
  function finish() {
    pointers.clear();
    start = safari = null;
    if (dragging) blockUntil = performance.now()+500;
    dragging = false;
    if (!dirty) return;
    dirty = false;
    if (!surface) layer.style.removeProperty('transition');
    refresh();
  }
  function touch(e) {
    if (e.type === 'touchcancel') { if (accept && start) dragging=true; return finish(); }
    if (accept && !accept(e.target)) return;
    if (e.type === 'touchstart' && !start) {
      if (!enabled(e)) return;
      blockUntil = 0;
    } else if (!start) return;
    // targetTouches can omit the second finger when it lands on a different prefecture.
    const [a,b=a] = Array.from(e.touches).filter(t => stage.contains(t.target) && (!accept || accept(t.target)));
    if (!a) {
      if (dragging) prevent(e);
      return finish();
    }
    const two = a !== b;
    if (two) { dragging = true; safari = null; }
    if (dragging) prevent(e);
    const mid = anchor((a.clientX+b.clientX)/2, (a.clientY+b.clientY)/2,
      Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)));
    if (!mid) return;
    if (e.type !== 'touchmove' || start.two !== two) {
      start = {...mid,two};
      return;
    }
    if (!dragging && Math.hypot(mid.x-start.x,mid.y-start.y)<7) return;
    dragging = true;
    prevent(e);
    if (two || start.zoom.scale>1) apply(start,mid,mid.distance/start.distance);
  }
  for (const type of ['touchstart','touchmove','touchend','touchcancel'])
    stage.addEventListener(type,touch,active);

  // Mouse drag and touch displays that only support Pointer Events.
  stage.addEventListener('pointerdown',e=>{
    if (!enabled(e) || e.button!==0) return;
    if (e.pointerType==='touch' && 'ontouchstart' in window) return;
    if (e.pointerType!=='touch' && read().scale<=1) { if (accept) blockUntil=0; return; }
    e.target.setPointerCapture?.(e.pointerId);
    pointers.set(e.pointerId,e);
    pointerTouch(e,'touchstart');
  });
  function pointerTouch(e,type) {
    touch({type, target:e.target, touches:[...pointers.values()]});
  }
  stage.addEventListener('pointermove',e=>{
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId,e);
    pointerTouch(e,'touchmove');
  });
  for (const name of ['pointerup','pointercancel','lostpointercapture']) {
    stage.addEventListener(name,e=>{
      if (pointers.delete(e.pointerId)) pointerTouch(e,accept && name==='pointercancel'?'touchcancel':'touchend');
    });
  }

  // Safari can deliver a native gesture without a pair of touch points.
  for (const type of ['gesturestart','gesturechange','gestureend']) {
    stage.addEventListener(type,e=>{
      if (!enabled(e)) return;
      prevent(e);
      if (start?.two) return;
      if (type==='gestureend') { if (safari) finish(); return; }
      const rect = svg.getBoundingClientRect();
      const mid = anchor(e.clientX || rect.left+rect.width/2, e.clientY || rect.top+rect.height/2);
      if (!safari || type==='gesturestart') safari = mid;
      dragging = true;
      if (type==='gesturechange' && e.scale>0) apply(safari,mid,e.scale);
    },active);
  }
  // Trackpad pinch is a Ctrl+wheel event in Chromium.
  stage.addEventListener('wheel',e=>{
    if (!enabled(e) || !e.ctrlKey || start || safari) return;
    prevent(e);
    const mid = anchor(e.clientX,e.clientY);
    apply(mid,mid,Math.exp(-e.deltaY/100));
    finish();
  },active);
  svg.addEventListener('click',e=>{
    if (accept && !accept(e.target)) return;
    if (dragging || performance.now()<blockUntil || (onTap && onTap(e))) {
      prevent(e);
      e.stopImmediatePropagation();
    }
  },true);
  window.addEventListener('blur',finish,{signal});
  return finish;
};

// Only the character-edition loader opts in. Override the map group's transform
// while fingers are in control, keeping siblings (avatars and controls) fixed.
if (document.currentScript?.dataset.characterMap === '1') (function () {
  const layer = document.getElementById('mapZoomLayer');
  const svg = layer?.ownerSVGElement;
  const toggle = document.getElementById('zoomToggle');
  if (!svg || !toggle || svg.hasAttribute('data-map-touch')) return;
  const style = document.createElement('style');
  style.textContent = `
    svg[data-map-touch] { touch-action:none; -webkit-user-select:none; user-select:none }
    svg[data-map-touch][data-hand-zoom] #mapZoomLayer {
      transform:var(--hand-transform) !important; transition:none !important;
    }
    svg[data-hand-zoom] :is(#geoLabels,#mapTooltipGroup) {visibility:hidden}
  `;
  document.head.appendChild(style);
  svg.setAttribute('data-map-touch','');
  const identity = {scale:1, tx:0, ty:0};
  let manual = null, previous = null;
  function accept(target) {
    return target === svg || target === layer.parentNode || layer.contains(target);
  }
  function read() {
    if (manual) return manual;
    if (!toggle.classList.contains('active')) return identity;
    const a = svg.getScreenCTM(), b = layer.getScreenCTM();
    if (!a || !b) return identity;
    const root = layer.parentNode === svg ? null : layer.parentNode.getScreenCTM();
    let matrix = a.inverse().multiply(b);
    if (root) matrix = matrix.multiply(root.inverse().multiply(a));
    return {scale:matrix.a,tx:matrix.e,ty:matrix.f};
  }
  function clear() {
    if (!manual) return;
    manual = null;
    svg.removeAttribute('data-hand-zoom');
    svg.style.removeProperty('--hand-transform');
    if (previous) {
      if (toggle.textContent === '🗺️') toggle.textContent = previous.text;
      if (previous.label === null) toggle.removeAttribute('aria-label');
      else toggle.setAttribute('aria-label',previous.label);
      previous = null;
    }
  }
  function update(z) {
    if (!manual) {
      previous = {text:toggle.textContent,label:toggle.getAttribute('aria-label')};
      toggle.textContent = '🗺️';
      toggle.setAttribute('aria-label',document.documentElement.lang === 'en' ? 'Show full map' : '地図全体に戻す');
    }
    manual = z;
    const parent = layer.parentNode;
    const m = svg.getScreenCTM().inverse().multiply(parent.getScreenCTM());
    const x = (z.tx + (z.scale-1)*m.e)/m.a;
    const y = (z.ty + (z.scale-1)*m.f)/m.d;
    svg.style.setProperty('--hand-transform','matrix('+z.scale+',0,0,'+z.scale+','+x+','+y+')');
    svg.setAttribute('data-hand-zoom','');
  }
  function reset() {
    clear();
    if (toggle.classList.contains('active')) toggle.click();
  }
  // Map taps are graded by the original quiz, with its own level and region rules.
  // A miss over water should never be graded as a distant country's centroid.
  const shape = 'path.state[data-abbr],path.pref[data-code],path.country[data-code]';
  const forwarded = new WeakSet();
  function landAt(x,y) {
    const hit = document.elementFromPoint(x,y);
    return hit && layer.contains(hit) && hit.matches(shape) ? hit : null;
  }
  function insideLocator(x,y) {
    const ctm = layer.getScreenCTM();
    if (!ctm) return false;
    const pt = svg.createSVGPoint();
    pt.x = x; pt.y = y;
    const p = pt.matrixTransform(ctm.inverse());
    for (const ring of layer.querySelectorAll('circle.tiny-locator')) {
      if (Math.hypot(p.x-ring.cx.baseVal.value,p.y-ring.cy.baseVal.value) < ring.r.baseVal.value) return true;
    }
    return false;
  }
  function mapTap(e) {
    if (forwarded.has(e) || e.detail === 0 || toggle.hidden) return false;
    const x = e.clientX, y = e.clientY;
    if (e.target.matches(shape) || insideLocator(x,y)) return false;
    // A small amount of finger drift can change a click's target to the common ancestor.
    let hit = landAt(x,y), px = x, py = y;
    if (!hit) {
      const choices = new Map();
      // Screen pixels, independent of the map scale. Never use the answer as a hint.
      for (const r of [2,4,6,8]) {
        for (let i=0;i<16;i++) {
          const a = i*Math.PI/8;
          const sx = x+r*Math.cos(a), sy = y+r*Math.sin(a);
          const path = landAt(sx,sy);
          if (!path) continue;
          const key = path.dataset.abbr || path.dataset.code;
          if (!choices.has(key)) choices.set(key,{hit:path,px:sx,py:sy});
          if (choices.size>1) return true;
        }
      }
      if (!choices.size) return true;
      ({hit,px,py}=choices.values().next().value);
    }
    const click = new MouseEvent('click',{bubbles:true,cancelable:true,view:window,
      clientX:px,clientY:py,detail:e.detail});
    forwarded.add(click);
    hit.dispatchEvent(click);
    return true;
  }
  const feedback = document.getElementById('feedback');
  if (feedback) new MutationObserver(()=>{
    if (feedback.classList.contains('show') && feedback.classList.contains('is-correct') &&
        (manual || toggle.classList.contains('active')) && !toggle.hidden) reset();
  }).observe(feedback,{attributes:true,attributeFilter:['class']});
  const finish = window.bindJapanMapGestures({
    svg, layer, toggle, read, update, surface:svg, accept,
    refresh(){ if (manual && manual.scale <= 1.001) reset(); },
    onTap:mapTap
  });
  toggle.addEventListener('click',e=>{
    if (!manual) return;
    clear();
    if (!toggle.classList.contains('active')) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  },true);
  // A new question, a tour or a region change takes back control.
  const observer = new MutationObserver(()=>{
    if (!manual) return;
    clear();
    finish();
  });
  observer.observe(layer,{attributes:true,attributeFilter:['transform','style']});
  observer.observe(toggle,{attributes:true,attributeFilter:['hidden','class']});
})();
