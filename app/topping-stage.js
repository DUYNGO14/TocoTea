import gsap from "gsap";
import { stepTopping } from "../lib/topping-motion.mjs";

const clamp = gsap.utils.clamp;

export function createToppingStage(stage) {
  const hero = stage.parentElement;
  const bodies = [...stage.querySelectorAll(".hero-ingredient")].map((element, index) => ({
    element, index, x: 0, y: 0, vx: 0, vy: 0, spin: 0, angle: 0,
    paint: gsap.quickSetter(element, "css"), active: false, lastHit: -Infinity,
  }));
  const byElement = new Map(bodies.map((body) => [body.element, body]));
  let rect;
  let ready = false;
  let stopped = false;
  let ticking = false;
  let drag = null;
  let pointer = null;

  function resize() {
    rect = stage.getBoundingClientRect();
    for (const body of bodies) {
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = body.element;
      body.centerX = offsetLeft + offsetWidth / 2;
      body.centerY = offsetTop + offsetHeight / 2;
      body.radius = offsetWidth * 0.55;
      body.minX = -body.centerX + body.radius * 0.45;
      body.maxX = Math.max(body.minX, rect.width - body.centerX - body.radius * 0.45);
      body.visible = offsetWidth > 0;
    }
  }

  function paint(body) {
    body.paint({ x: body.x, y: body.y, rotation: body.angle, force3D: true });
  }

  function tick(_, delta) {
    const seconds = Math.min(delta / 1000, 0.032);
    const now = performance.now();
    let moving = false;
    for (const body of bodies) {
      if (!body.visible || body === drag?.body || !body.active) continue;
      moving = true;
      if (now < body.start) continue;
      body.active = stepTopping(body, seconds);
      paint(body);
    }
    if (!moving) {
      gsap.ticker.remove(tick);
      ticking = false;
    }
  }

  function wake() {
    if (ticking) return;
    ticking = true;
    gsap.ticker.add(tick);
  }

  function kick(body, vx, vy) {
    body.vx = vx;
    body.vy = vy;
    body.spin = clamp(-270, 270, vx * 0.95);
    body.start = 0;
    body.active = true;
    wake();
  }

  function release(event) {
    if (drag?.id !== event.pointerId) return;
    const { body, vx, vy, last, moved } = drag;
    drag = null;
    if (body.element.hasPointerCapture(event.pointerId)) body.element.releasePointerCapture(event.pointerId);
    const momentum = Math.max(0, 1 - (performance.now() - last) / 125);
    const cancelled = event.type === "pointercancel";
    kick(body, cancelled ? 0 : vx * momentum, cancelled ? 0 : moved ? vy * momentum : -320);
  }

  function onDown(event) {
    const body = byElement.get(event.target.closest(".hero-ingredient"));
    if (!body || drag || !ready || event.button !== 0) return;
    body.element.setPointerCapture(event.pointerId);
    drag = { body, id: event.pointerId, x: event.clientX, y: event.clientY,
      vx: 0, vy: 0, last: performance.now(), moved: false };
    body.active = false;
    pointer = null;
  }

  function onMove(event) {
    if (!ready) return;
    const current = { x: event.clientX, y: event.clientY, at: performance.now() };
    if (drag?.id === event.pointerId) {
      const { body } = drag;
      const dx = current.x - drag.x;
      const dy = current.y - drag.y;
      const elapsed = Math.max(8, current.at - drag.last);
      body.x = clamp(body.minX, body.maxX, body.x + dx);
      body.y = clamp(-body.centerY + body.radius, 0, body.y + dy);
      body.angle += dx * 0.4;
      paint(body);
      Object.assign(drag, {
        x: current.x, y: current.y, last: current.at,
        vx: drag.vx * 0.35 + clamp(-850, 850, dx * 1000 / elapsed) * 0.65,
        vy: drag.vy * 0.35 + clamp(-850, 850, dy * 1000 / elapsed) * 0.65,
        moved: drag.moved || Math.abs(dx) + Math.abs(dy) > 2,
      });
      return;
    }
    const previous = pointer;
    pointer = current;
    if (!previous || drag || event.pointerType !== "mouse") return;
    const elapsed = current.at - previous.at;
    if (elapsed > 85) return;
    const dx = current.x - previous.x;
    const dy = current.y - previous.y;
    const speed = Math.hypot(dx, dy) * 1000 / Math.max(elapsed, 12);
    if (speed < 420 || Math.hypot(dx, dy) < 4) return;
    const bounds = stage.getBoundingClientRect();
    const length = dx * dx + dy * dy;
    for (const body of bodies) {
      if (!body.visible || body.y < -35 || current.at - body.lastHit < 430) continue;
      const x = bounds.left + body.centerX + body.x - previous.x;
      const y = bounds.top + body.centerY + body.y - previous.y;
      const along = clamp(0, 1, (x * dx + y * dy) / length);
      if ((x - along * dx) ** 2 + (y - along * dy) ** 2 > body.radius ** 2) continue;
      body.lastHit = current.at;
      kick(body, clamp(-260, 260, dx / Math.sqrt(length) * speed * 0.18), -clamp(125, 365, speed * 0.19));
    }
  }

  function clearPointer() { pointer = null; }

  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  stage.addEventListener("pointerdown", onDown);
  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", clearPointer);
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);
  stage.addEventListener("lostpointercapture", release);

  // Do not spend the entrance tween while the image files are still loading.
  Promise.allSettled([...stage.querySelectorAll("img")].map((image) => image.decode())).then(() => {
    if (stopped) return;
    resize();
    const start = performance.now() + 100;
    for (const body of bodies) {
      body.y = -rect.height - 110 - (body.index * 17) % 130;
      body.vy = 60;
      body.angle = -40 + body.index * 13 % 80;
      body.spin = -100 + body.index * 23 % 200;
      body.start = start + (body.index * 53) % 680;
      body.active = true;
      paint(body);
    }
    stage.dataset.motion = "ready";
    ready = true;
    wake();
  });

  return {
    tossAll() {
      if (!ready) return;
      for (const body of bodies) {
        if (body === drag?.body || !body.visible) continue;
        const direction = body.centerX < rect.width / 2 ? 1 : -1;
        kick(body, direction * (70 + body.index * 19 % 160), -410 - body.index * 71 % 360);
      }
    },
    destroy() {
      stopped = true;
      observer.disconnect();
      gsap.ticker.remove(tick);
      stage.removeEventListener("pointerdown", onDown);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", clearPointer);
      stage.removeEventListener("pointerup", release);
      stage.removeEventListener("pointercancel", release);
      stage.removeEventListener("lostpointercapture", release);
      delete stage.dataset.motion;
      for (const body of bodies) gsap.set(body.element, { clearProps: "transform" });
    },
  };
}
