"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/animations/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Props = { children: ReactNode };

/** Cursor personalizado con inercia — desactivado en touch y reduced motion */
export function CursorProvider({ children }: Props) {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const pos = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
    };

    const onOver = (e: Event) => {
      const t = (e.target as HTMLElement).closest("[data-cursor]");
      const scale = t?.getAttribute("data-cursor") ?? "1";
      gsap.to(ring, { scale: parseFloat(scale), duration: 0.4, ease: "power3.out" });
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);

    let raf = 0;
    const tick = () => {
      cur.x += (pos.x - cur.x) * 0.18;
      cur.y += (pos.y - cur.y) * 0.18;
      gsap.set(dot, { x: pos.x, y: pos.y });
      gsap.set(ring, { x: cur.x, y: cur.y });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  if (reduced) return <>{children}</>;

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
        aria-hidden
      >
        <div
          ref={dotRef}
          className="pointer-events-none fixed top-0 left-0 z-[10000] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold mix-blend-difference"
        />
        <div
          ref={ringRef}
          className="pointer-events-none fixed top-0 left-0 z-[9999] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/40 mix-blend-difference"
        />
      </div>
      {children}
    </>
  );
}
