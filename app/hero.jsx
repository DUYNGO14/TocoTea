"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { createToppingStage } from "./topping-stage";
import pearl from "../assets/pearl.webp";
import gold from "../assets/jelly-gold.webp";
import white from "../assets/jelly-white.webp";
import brown from "../assets/jelly-brown.webp";
import ice from "../assets/ice.webp";

gsap.registerPlugin(useGSAP);

const ingredients = [pearl, gold, pearl, brown, pearl, white, ice, brown];
const pieces = Array.from({ length: 42 }, (_, index) => {
  const column = index % 21;
  const row = Math.floor(index / 21);
  return {
    image: ingredients[(index * 5 + row) % ingredients.length],
    x: column * 4.85 + (row ? 2.2 : 0),
    bottom: row * (18 + (column * 17) % 46) - (row ? 0 : 13),
    size: 38 + (index * 31) % 45,
    rotation: (index * 43) % 94 - 47,
  };
});

export default function Hero({ slides, featured, onFeaturedClick }) {
  const root = useRef(null);
  const stage = useRef(null);
  const toppingStage = useRef(null);
  const carousel = useRef(null);
  const activeIndex = useRef(0);
  const [shownIndex, setShownIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const userPaused = useRef(false);

  useGSAP(({ selector }) => {
    const motion = gsap.matchMedia();
    motion.add({
      animate: "(prefers-reduced-motion: no-preference)",
      reduced: "(prefers-reduced-motion: reduce)",
    }, ({ conditions }) => {
      const animate = conditions.animate;
      const cups = selector(".hero-slide");
      const titles = selector(".hero-title-slide");
      const descriptions = selector(".hero-description-slide");
      let inView = false;
      let timer = null;
      let transition = null;
      let pending = null;

      function showSlide(index) {
        cups.forEach((cup, i) => {
          gsap.set([cup, titles[i], descriptions[i]], { x: 0, y: 0, rotation: 0, autoAlpha: i === index ? 1 : 0 });
        });
        setShownIndex(index);
      }

      function restart() {
        timer?.kill();
        timer = null;
        if (!animate || transition || userPaused.current || !inView || document.visibilityState !== "visible") return;
        timer = gsap.delayedCall(4.85, () => advance(1));
      }

      function playPending() {
        const request = pending;
        pending = null;
        const previous = activeIndex.current;
        if (!request || request.index === previous) {
          restart();
          return;
        }
        const { index, direction } = request;
        activeIndex.current = index;
        if (!animate) {
          showSlide(index);
          return;
        }

        const incoming = cups[index];
        const outgoing = cups[previous];
        const outgoingText = [titles[previous], descriptions[previous]];
        const incomingText = [titles[index], descriptions[index]];
        const distance = (root.current.clientWidth / 2 + incoming.offsetWidth / 2) * direction;
        transition = gsap.timeline({
          onComplete() {
            transition = null;
            playPending();
          },
        });
        transition
          .fromTo(incoming, { x: distance, rotation: 17 * direction, autoAlpha: 0 }, {
            x: 0, rotation: 0, autoAlpha: 1, ease: "power3.inOut", duration: 1.05, immediateRender: false,
          }, 0)
          .to(outgoing, { x: -distance, rotation: -16 * direction, autoAlpha: 0, ease: "power3.inOut", duration: 1.05 }, 0)
          .to(outgoingText, { y: -14, autoAlpha: 0, ease: "power2.in", duration: 0.32 }, 0.12)
          .call(() => setShownIndex(index), [], 0.42)
          .fromTo(incomingText, { y: 18, autoAlpha: 0 }, {
            y: 0, autoAlpha: 1, ease: "power3.out", duration: 0.55, immediateRender: false,
          }, 0.42);
      }

      function advance(direction) {
        timer?.kill();
        timer = null;
        const from = pending?.index ?? activeIndex.current;
        pending = { index: (from + direction + cups.length) % cups.length, direction };
        if (!transition) playPending();
      }

      function onVisibility() {
        if (animate && document.visibilityState === "visible" && !toppingStage.current) {
          toppingStage.current = createToppingStage(stage.current);
        }
        restart();
      }

      showSlide(activeIndex.current);
      carousel.current = { advance, restart };
      const observer = new IntersectionObserver(([entry]) => {
        inView = entry.intersectionRatio >= 0.25;
        restart();
      }, { threshold: 0.25 });
      observer.observe(root.current);
      document.addEventListener("visibilitychange", onVisibility);
      onVisibility();
      return () => {
        timer?.kill();
        transition?.kill();
        gsap.set([...cups, ...titles, ...descriptions], { clearProps: "transform,opacity,visibility" });
        document.removeEventListener("visibilitychange", onVisibility);
        toppingStage.current?.destroy();
        toppingStage.current = null;
        observer.disconnect();
        carousel.current = null;
      };
    });
    return () => motion.revert();
  }, { scope: root });

  function toggleCarousel() {
    userPaused.current = !userPaused.current;
    setPaused(userPaused.current);
    carousel.current?.restart();
  }

  return (
    <section className="hero" ref={root} aria-labelledby="hero-title">
      <div className="shell hero-inner">
        <h1 id="hero-title">
          {slides.map((slide, index) => (
            <span className="hero-title-slide" data-initial={index === 0} key={slide.id}>
              {slide.title}<br /><em>{slide.accent}</em>
            </span>
          ))}
        </h1>
        <div className="hero-art">
          {slides.map((slide, index) => <div className="hero-slide" data-initial={index === 0} key={slide.id}>{slide.image}</div>)}
        </div>
        <div className="hero-copy">
          <div className="hero-description">
            {slides.map((slide, index) => (
              <div className="hero-description-slide" data-initial={index === 0} key={slide.id}>
                <span className="hero-kicker">{slide.label ?? "Trà sữa & topping"}</span>
                <p>{slide.description}</p>
              </div>
            ))}
          </div>
          <div className="hero-actions"><a className="button yellow" href="#tu-pha">Tự pha ly</a><a className="button hero-outline" href="#menu">Xem menu</a></div>
        </div>
        <aside className="hero-featured" aria-label="Món nổi bật">
          {featured.map((drink) => <a key={drink.id} href={`#mon-${drink.id}`} onClick={() => onFeaturedClick(drink)}>
            <span>Món nổi bật</span><strong>{drink.name}</strong><b>{drink.formatted}</b>
          </a>)}
        </aside>
      </div>
      <div className="ingredient-stage" ref={stage} aria-hidden="true">
        {pieces.map(({ image, x, bottom, size, rotation }, index) => (
          <div className="hero-ingredient" key={index}
            style={{ "--x": x + "%", "--bottom": bottom + "px", "--size": size + "px", "--spin": rotation + "deg" }}>
            <Image src={image} alt="" unoptimized loading="eager" draggable={false} />
          </div>
        ))}
      </div>
      <div className="hero-navigation" role="group" aria-label="Chuyển ly nổi bật">
        <button type="button" aria-label="Ly trước" onClick={() => carousel.current?.advance(-1)}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14 6-6 6 6 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button type="button" aria-label="Ly tiếp theo" onClick={() => carousel.current?.advance(1)}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m10 6 6 6-6 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
      <div className="hero-motion-controls">
        <button className="toss-button" onClick={() => toppingStage.current?.tossAll()}><span aria-hidden="true">✦</span> Hất topping</button>
        <button className="toss-button carousel-toggle" aria-label={paused ? "Tiếp tục đổi ly" : "Dừng đổi ly"} onClick={toggleCarousel}>{paused ? "▶" : "Ⅱ"}</button>
        <span className="hero-slide-count">
          <span>{String(shownIndex + 1).padStart(2, "0")}</span>
          <span> / {String(slides.length).padStart(2, "0")}</span>
        </span>
      </div>
    </section>
  );
}
