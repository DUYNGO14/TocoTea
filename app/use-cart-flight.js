"use client";

import { useRef } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/dist/MotionPathPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, MotionPathPlugin);

export function useCartFlight() {
  const running = useRef(null);

  function cancelCartFlight() {
    const flight = running.current;
    if (!flight) return;
    running.current = null;
    flight.timeline.kill();
    flight.image.remove();
    flight.icon.style.removeProperty("transform");
  }

  const { contextSafe } = useGSAP(() => cancelCartFlight);

  const flyToCart = contextSafe((source, cartButton) => {
    cancelCartFlight();
    const icon = cartButton?.querySelector("svg");
    if (!source?.naturalWidth || !icon || !source.offsetWidth ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const start = source.getBoundingClientRect();
    const target = icon.getBoundingClientRect();
    const style = getComputedStyle(source);
    const transform = new DOMMatrixReadOnly(style.transform);
    const angle = Math.atan2(transform.b, transform.a);
    const ratio = source.offsetHeight / source.offsetWidth;
    const width = start.width / (Math.abs(Math.cos(angle)) + ratio * Math.abs(Math.sin(angle)));
    const height = width * ratio;
    const x = start.left + start.width / 2;
    const y = start.top + start.height / 2;
    const dx = target.left + target.width / 2 - x;
    const dy = target.top + target.height / 2 - y;
    const duration = gsap.utils.clamp(0.57, 0.83, 0.49 + Math.hypot(dx, dy) / 2400);
    const lift = gsap.utils.clamp(48, 110, Math.abs(dx) * 0.2);
    const bend = (Math.sign(dx) || 1) * Math.min(68, 26 + Math.abs(dx) * 0.09);
    const path = `M0 0 C${dx * 0.25 + bend} ${dy * 0.18 - lift}, ${dx * 0.77 + bend} ${dy * 0.84 - lift}, ${dx} ${dy}`;

    const image = document.createElement("img");
    image.className = "cart-flight-image";
    image.src = source.currentSrc || source.src;
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    gsap.set(image, {
      left: x - width / 2, top: y - height / 2, width, height, clipPath: style.clipPath,
      rotation: angle * 180 / Math.PI, force3D: true,
    });
    document.body.append(image);

    const timeline = gsap.timeline({
      onComplete() {
        running.current = null;
        image.remove();
      },
    });
    running.current = { timeline, image, icon };
    timeline
      .to(image, { motionPath: { path }, duration, ease: "power2.inOut" }, 0)
      .to(image, { scale: Math.min(0.19, target.height / height), rotation: dx < 0 ? -13 : 13, duration, ease: "power2.inOut" }, 0)
      .to(image, { opacity: 0, duration: 0.11, ease: "power1.in" }, duration - 0.11)
      .fromTo(icon, { scale: 1 }, {
        scale: 1.23, duration: 0.1, yoyo: true, repeat: 1, ease: "power2.out", clearProps: "transform",
      }, duration - 0.015);
  });

  return { flyToCart, cancelCartFlight };
}
