"use client";

import type Lenis from "lenis";
import { ScrollTrigger } from "./gsap";

/** Sincroniza Lenis con ScrollTrigger mediante scrollerProxy */
export function connectLenisScroll(lenis: Lenis) {
  ScrollTrigger.scrollerProxy(document.documentElement, {
    scrollTop(value?: number) {
      if (value !== undefined) {
        lenis.scrollTo(value, { immediate: true });
      }
      return lenis.scroll;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: document.documentElement.style.transform ? "transform" : "fixed",
  });

  lenis.on("scroll", ScrollTrigger.update);

  ScrollTrigger.addEventListener("refresh", () => lenis.resize());
  ScrollTrigger.refresh();

  return () => {
    ScrollTrigger.scrollerProxy(document.documentElement, {});
    lenis.off("scroll", ScrollTrigger.update);
  };
}
