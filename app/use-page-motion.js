"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function usePageMotion(page, header) {
  useGSAP(({ selector }) => {
    const links = [...header.current.querySelectorAll("nav a")];
    const progress = header.current.querySelector(".scroll-progress-fill");
    const showProgress = gsap.quickSetter(progress, "scaleX");
    const sections = selector("#nguon-goc, #tu-pha, #menu");
    let starts = [];
    let current = "";

    function update(trigger) {
      showProgress(trigger.progress);
      const readingLine = trigger.scroll() + window.innerHeight * 0.38;
      const next = readingLine >= starts[0] ? sections[starts.findLastIndex((start) => start <= readingLine)].id : "";
      if (current === next) return;
      current = next;
      for (const link of links) {
        if (link.hash === "#" + current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }

    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: update,
      onRefresh(trigger) {
        const scroll = trigger.scroll();
        starts = sections.map((section) => section.getBoundingClientRect().top + scroll);
        update(trigger);
      },
    });

    const media = gsap.matchMedia();
    media.add({
      desktop: "(min-width: 701px)",
      mobile: "(max-width: 700px)",
      reduced: "(prefers-reduced-motion: reduce)",
    }, ({ conditions }) => {
      if (conditions.reduced) return;
      const hero = selector(".hero")[0];
      const drift = conditions.desktop ? 1 : 0.58;
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom 18%", scrub: 0.35 },
      })
        .to(selector(".hero h1"), { y: -45 * drift }, 0)
        .to(selector(".hero-art"), { y: 42 * drift }, 0);

      function reveal(target, trigger, offset = 24, stagger = 0) {
        gsap.fromTo(target, { y: offset, opacity: 0.58 }, {
          y: 0, opacity: 1, duration: 0.68, stagger, ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger, start: "top 92%", once: true },
        });
      }

      const originsCopy = conditions.desktop ? ".origins-copy" : ".origins-intro";
      for (const name of [".map-panel", originsCopy, ".mix-preview", ".mix-controls", ".menu-heading"]) {
        const element = selector(name)[0];
        reveal(element, element);
      }
      for (const [index, card] of selector(".menu-card").entries()) {
        const column = index % (conditions.desktop ? 3 : 2);
        gsap.fromTo(card, { y: 29, opacity: 0.58 }, {
          y: 0, opacity: 1, delay: column * 0.065, duration: 0.58, ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: card, start: "top 94%", once: true },
        });
      }

      const ribbon = selector(".ribbon")[0];
      reveal(selector(".ribbon > *"), ribbon, 9, 0.045);
      gsap.fromTo(selector(".mix-garnish"), { y: 18 }, {
        y: (index) => index === 0 ? -26 : -39, ease: "none",
        scrollTrigger: { trigger: selector(".mix")[0], start: "top bottom", end: "bottom top", scrub: 0.55 },
      });
    });

    return () => {
      media.revert();
      for (const link of links) link.removeAttribute("aria-current");
      progress.style.removeProperty("transform");
    };
  }, { scope: page });
}
