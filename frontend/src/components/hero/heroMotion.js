export function attachHeroMotion(stage) {
  const layers = [...stage.querySelectorAll("[data-depth]")].map((element) => ({
    element,
    depth: Number(element.dataset.depth),
  }));
  let visible = false;
  let active = false;
  let paused = false;
  let bounds;
  let frame = 0;
  let lastTime = 0;
  let x = 0;
  let y = 0;
  let targetX = 0;
  let targetY = 0;

  function draw(time) {
    frame = 0;
    const elapsed = lastTime ? Math.min(time - lastTime, 48) : 16;
    const blend = 1 - Math.exp(-elapsed / 75);
    lastTime = time;
    x += (targetX - x) * blend;
    y += (targetY - y) * blend;

    const settled = Math.abs(targetX - x) < .08 && Math.abs(targetY - y) < .08;
    if (settled) {
      x = targetX;
      y = targetY;
      lastTime = 0;
    }
    for (const { element, depth } of layers) {
      element.style.transform = `translate3d(${(x * depth).toFixed(2)}px, ${(y * depth).toFixed(2)}px, 0)`;
    }
    if (!settled) frame = requestAnimationFrame(draw);
  }

  function move(event) {
    if (!active || event.pointerType === "touch") return;
    bounds ??= stage.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const clamp = (value) => Math.max(-1, Math.min(1, value));
    targetX = clamp((event.clientX - bounds.left) / bounds.width * 2 - 1) * 16;
    targetY = clamp((event.clientY - bounds.top) / bounds.height * 2 - 1) * 12;
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function center() {
    bounds = undefined;
    targetX = 0;
    targetY = 0;
    if (active && !frame && (x || y)) frame = requestAnimationFrame(draw);
  }

  function stopFrame() {
    if (frame) cancelAnimationFrame(frame);
    frame = lastTime = x = y = targetX = targetY = 0;
    for (const { element } of layers) element.style.removeProperty("transform");
  }

  function sync() {
    active = visible && !paused && !document.hidden;
    stage.dataset.motionActive = String(active);
    if (!active) stopFrame();
  }

  function invalidateBounds() {
    bounds = undefined;
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(stage);
  stage.dataset.motionReady = "true";
  stage.addEventListener("pointermove", move, { passive: true });
  stage.addEventListener("pointerleave", center);
  stage.addEventListener("pointercancel", center);
  window.addEventListener("resize", invalidateBounds, { passive: true });
  window.addEventListener("scroll", invalidateBounds, { passive: true });
  document.addEventListener("visibilitychange", sync);

  return {
    setPaused(value) {
      paused = value;
      sync();
    },
    destroy() {
      observer.disconnect();
      stopFrame();
      delete stage.dataset.motionReady;
      delete stage.dataset.motionActive;
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", center);
      stage.removeEventListener("pointercancel", center);
      window.removeEventListener("resize", invalidateBounds);
      window.removeEventListener("scroll", invalidateBounds);
      document.removeEventListener("visibilitychange", sync);
    },
  };
}
