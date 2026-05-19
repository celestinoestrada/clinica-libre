"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { IMAGES } from "@/lib/content/clinica-libre";

export function FamiliesSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      gsap.from(".families-content", {
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 78%" },
      });
    },
    { scope: ref }
  );

  return (
    <section
      id="familias"
      ref={ref}
      className="relative bg-charcoal py-32 md:py-40"
      aria-labelledby="families-heading"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2 md:gap-20 md:px-12">
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl md:order-2">
          <CinematicImage
            src={IMAGES.families.src}
            alt={IMAGES.families.alt}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-charcoal-deep/30" />
        </div>
        <div className="families-content md:order-1">
          <p className="text-xs uppercase tracking-[0.3em] text-gold/60">Familias</p>
          <h2 id="families-heading" className="mt-4 font-serif text-4xl text-beige md:text-5xl">
            La recuperación también incluye a quienes aman.
          </h2>
          <p className="mt-8 text-base leading-relaxed text-beige/55">
            Las familias forman parte fundamental del proceso de transformación.
          </p>
          <p className="mt-4 text-base leading-relaxed text-beige/45">
            Por eso promovemos espacios de comunicación, acompañamiento y reconstrucción emocional
            para fortalecer vínculos y generar estabilidad duradera.
          </p>
        </div>
      </div>
    </section>
  );
}
