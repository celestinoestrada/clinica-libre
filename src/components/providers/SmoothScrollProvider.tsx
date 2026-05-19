"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import { registerGsapPlugins } from "@/lib/animations/gsap";
import { connectLenisScroll } from "@/lib/animations/scroll";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Props = { children: ReactNode };

/** Lenis smooth scroll + integración ScrollTrigger */
export function SmoothScrollProvider({ children }: Props) {
  const reduced = usePrefersReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    registerGsapPlugins();

    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    const disconnect = connectLenisScroll(lenis);

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      disconnect();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  return <>{children}</>;
}
