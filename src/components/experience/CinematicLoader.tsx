"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { BrandLogo } from "@/components/ui/BrandLogo";

type Props = {
  onComplete: () => void;
};

export function CinematicLoader({ onComplete }: Props) {
  const [done, setDone] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete();
        },
      });

      tl.from(".loader-logo", { y: 30, opacity: 0, duration: 1, ease: "power4.out" })
        .from(".loader-line", { scaleX: 0, duration: 1.2, ease: "power3.inOut" }, "-=0.4")
        .to(".loader-wrap", { opacity: 0, duration: 0.8, delay: 0.5, ease: "power2.inOut" })
        .set(".loader-wrap", { display: "none" });
    },
    { scope: wrapRef, dependencies: [onComplete] }
  );

  if (done) return null;

  return (
    <div
      ref={wrapRef}
      className="loader-wrap fixed inset-0 z-[10001] flex flex-col items-center justify-center bg-charcoal-deep"
      aria-live="polite"
      aria-label="Cargando"
    >
      <div className="loader-logo">
        <BrandLogo width={280} height={84} priority className="max-h-20 md:max-h-24" />
      </div>
      <div className="mt-12 h-px w-48 overflow-hidden bg-beige/20">
        <div className="loader-line h-full w-full origin-left bg-gold" />
      </div>
    </div>
  );
}
