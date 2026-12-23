// Main quiz only. Keep the map controls and the rest of the page stationary.
window.bindJapanMapGestures = function ({svg, layer, toggle, read, update, refresh}) {
  const stage = svg.parentElement;
  const active = {passive:false};
  const pointers = new Map();
  let start, safari, dragging = false, dirty = false, blockUntil = 0;
  const enabled = e => !toggle.hidden && !e.target.closest('button,a,input,select');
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
    if (!dirty) layer.style.transition = 'none';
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
    layer.style.removeProperty('transition');
    refresh();
  }
  function touch(e) {
    if (e.type === 'touchcancel') return finish();
    if (e.type === 'touchstart' && !start) {
      if (!enabled(e)) return;
      blockUntil = 0;
    } else if (!start) return;
    // targetTouches can omit the second finger when it lands on a different prefecture.
    const [a,b=a] = Array.from(e.touches).filter(t => stage.contains(t.target));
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
    if (e.pointerType!=='touch' && read().scale<=1) return;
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
      if (pointers.delete(e.pointerId)) pointerTouch(e,'touchend');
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
    if (dragging || performance.now()<blockUntil) {
      prevent(e);
      e.stopImmediatePropagation();
    }
  },true);
  window.addEventListener('blur',finish);
  return finish;
};
