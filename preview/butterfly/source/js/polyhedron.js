(() => {
  const model = document.querySelector('.ph-polyhedron');
  if (!model) return;
  const compact = matchMedia('(max-width: 900px)');
  const initialStyle = getComputedStyle(model);
  const initialYaw = parseFloat(initialStyle.getPropertyValue('--frame-yaw'));
  const initialPitch = parseFloat(initialStyle.getPropertyValue('--frame-pitch'));
  let yaw = initialYaw;
  let pitch = initialPitch;
  let drag;
  let moved = false;
  const rotate = (x, y) => {
    yaw = x;
    pitch = Math.max(-85, Math.min(85, y));
    model.style.setProperty('--frame-yaw', yaw + 'deg');
    model.style.setProperty('--frame-pitch', pitch + 'deg');
  };
  const setMode = () => {
    model.disabled = compact.matches;
    if (model.disabled) rotate(initialYaw, initialPitch);
  };
  setMode();
  compact.addEventListener('change', setMode);
  model.addEventListener('pointerdown', event => {
    if (model.disabled || !event.isPrimary || event.button !== 0) return;
    moved = false;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, yaw, pitch };
    model.setPointerCapture(event.pointerId);
  });
  model.addEventListener('pointermove', event => {
    if (event.pointerId !== drag?.id) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.hypot(dx, dy) > 3) moved = true;
    if (moved) rotate(drag.yaw + dx * 0.7, drag.pitch - dy * 0.7);
  });
  model.addEventListener('lostpointercapture', () => { drag = undefined; });
  model.addEventListener('click', event => {
    if (!moved || event.detail === 0) rotate(yaw + 30, pitch);
  });
})();
