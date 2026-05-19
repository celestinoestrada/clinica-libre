"use client";

import { gsap, ScrollTrigger } from "./gsap";

/** Revelación editorial con stagger — reutilizable en secciones */
export function revealStagger(
  targets: gsap.TweenTarget | string,
  options?: {
    y?: number;
    duration?: number;
    stagger?: number;
    delay?: number;
  }
) {
  const { y = 60, duration = 1.2, stagger = 0.12, delay = 0 } = options ?? {};
  return gsap.from(targets, {
    y,
    opacity: 0,
    duration,
    stagger,
    delay,
    ease: "power3.out",
  });
}

/** Parallax suave en capas — valor en px de desplazamiento */
export function parallaxLayer(
  element: Element,
  distance: number,
  scrollTriggerConfig: ScrollTrigger.Vars
) {
  return gsap.to(element, {
    y: distance,
    ease: "none",
    scrollTrigger: scrollTriggerConfig,
  });
}

/** Kinetic typography — split por líneas con data attribute */
export function animateHeadlineLines(container: HTMLElement, scrub = 0.8) {
  const lines = container.querySelectorAll("[data-line]");
  return gsap.from(lines, {
    yPercent: 110,
    opacity: 0,
    rotateX: -12,
    transformOrigin: "50% 100%",
    stagger: 0.08,
    ease: "power4.out",
    scrollTrigger: {
      trigger: container,
      start: "top 78%",
      end: "top 35%",
      scrub,
    },
  });
}
