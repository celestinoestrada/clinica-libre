"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { PHILOSOPHY_WORDS } from "@/lib/content/clinica-libre";

export function PhilosophySection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      gsap.from(".philosophy-word", {
        opacity: 0.15,
        y: 80,
        stagger: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      gsap.to(".philosophy-glow", {
        opacity: 0.5,
        scale: 1.2,
        scrollTrigger: {
          trigger: ref.current,
          start: "top center",
          end: "bottom center",
          scrub: true,
        },
      });
    },
    { scope: ref }
  );

  return (
    <section
      id="filosofia"
      ref={ref}
      className="relative overflow-hidden bg-beige-soft py-40 text-charcoal md:py-56"
      aria-labelledby="philosophy-heading"
    >
      <div
        className="philosophy-glow pointer-events-none absolute left-1/2 top-1/2 h-[50vw] w-[50vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/20 blur-[120px] opacity-20"
        aria-hidden
      />
      <p id="philosophy-heading" className="sr-only">
        Filosofía de Clínica Libre
      </p>
      <div className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-6 px-6 md:gap-x-8">
        {PHILOSOPHY_WORDS.map((w, i) => (
          <span
            key={i}
            className={`philosophy-word font-serif ${
              w === "·" ? "text-2xl text-gold/40" : "text-[clamp(2rem,6vw,4.5rem)] font-light"
            }`}
          >
            {w}
          </span>
        ))}
      </div>
    </section>
  );
}
