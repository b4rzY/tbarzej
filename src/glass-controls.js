// Drag deltas preserve the view on release. Vertical touch gestures remain scrolling.
export function bindGlassControls(stage, target, host = window) {
  const clamp = n => Math.max(-1, Math.min(1, n));
  let drag = null;
  function stop() {
    const id = drag?.id;
    drag = null;
    stage.classList.remove('is-dragging');
    if (id !== undefined && stage.hasPointerCapture(id)) stage.releasePointerCapture(id);
  }
  stage.addEventListener('pointerdown', e => {
    if (drag || e.isPrimary === false || e.button !== 0) return;
    const rect = stage.getBoundingClientRect();
    drag = {id:e.pointerId, x:e.clientX, y:e.clientY, tx:target.x, ty:target.y, width:rect.width, height:rect.height};
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('is-dragging');
  });
  stage.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (e.pointerType === 'mouse' && !(e.buttons & 1)) { stop(); return; }
    target.set(clamp(drag.tx + (e.clientX-drag.x)*2/drag.width), clamp(drag.ty - (e.clientY-drag.y)*2/drag.height));
  }, {passive:true});
  for (const name of ['pointerup','pointercancel','lostpointercapture']) stage.addEventListener(name, e => { if (e.pointerId === drag?.id) stop(); });
  host.addEventListener('blur', stop);
  host.addEventListener('scroll', stop, {passive:true});
  stage.addEventListener('keydown', e => {
    if (e.key === 'Escape') { stop(); return; }
    if (e.key === 'Home') { e.preventDefault(); stop(); target.set(0,0); return; }
    if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return;
    e.preventDefault(); stop();
    target.set(clamp(target.x + (e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0)), clamp(target.y + (e.key==='ArrowUp'?.2:e.key==='ArrowDown'?-.2:0)));
  });
  return stop;
}
