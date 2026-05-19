"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { IMAGES } from "@/lib/content/clinica-libre";
import { SITE } from "@/lib/constants";

export function WhoWeAreSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      gsap.from(".who-content", {
        x: -40,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
      gsap.from(".who-visual", {
        scale: 1.08,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-charcoal-deep py-32 md:py-40"
      aria-labelledby="who-heading"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-2 md:px-12">
        <div className="who-content">
          <p className="text-xs uppercase tracking-[0.3em] text-gold/60">Quiénes somos</p>
          <h2 id="who-heading" className="mt-4 font-serif text-4xl leading-tight text-beige md:text-5xl">
            Más que un centro de rehabilitación.
          </h2>
          <p className="mt-8 text-base leading-relaxed text-beige/60">
            {SITE.name} nace con la visión de ofrecer una experiencia de recuperación humana,
            profesional y digna.
          </p>
          <p className="mt-4 text-base leading-relaxed text-beige/50">
            Nuestro enfoque integra acompañamiento emocional, atención especializada y espacios
            diseñados para brindar calma, claridad y estabilidad.
          </p>
          <p className="mt-6 border-l border-gold/30 pl-6 font-serif text-lg italic text-gold/80">
            {SITE.philosophy}
          </p>
        </div>
        <div className="who-visual relative aspect-[4/5] overflow-hidden rounded-3xl">
          <CinematicImage
            src={IMAGES.whoWeAre.src}
            alt={IMAGES.whoWeAre.alt}
            sizes="(max-width: 768px) 100vw, 45vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
