"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { GALLERY_SPACES } from "@/lib/content/clinica-libre";

/** Galería horizontal — instalaciones con scroll pinneado */
export function HorizontalGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const scrollWidth = () => track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: () => -scrollWidth(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          end: () => `+=${scrollWidth()}`,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="instalaciones"
      ref={sectionRef}
      className="relative overflow-hidden bg-charcoal py-24"
      aria-labelledby="gallery-heading"
    >
      <div className="mb-16 px-6 md:px-12">
        <p className="text-xs uppercase tracking-[0.3em] text-gold/60">Instalaciones</p>
        <h2
          id="gallery-heading"
          className="mt-4 max-w-2xl font-serif text-[clamp(2rem,5vw,3.5rem)] text-beige"
        >
          Un entorno diseñado para sanar
        </h2>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-beige/50">
          Cada espacio fue pensado para transmitir tranquilidad, privacidad y seguridad emocional.
        </p>
      </div>
      <div className="h-[70vh] overflow-hidden">
        <div ref={trackRef} className="flex h-full w-max gap-6 px-6 md:gap-10 md:px-12">
          {GALLERY_SPACES.map((space) => (
            <figure
              key={space.name}
              className="group relative flex h-full w-[75vw] shrink-0 flex-col justify-end overflow-hidden rounded-3xl md:w-[45vw]"
              data-cursor="1.2"
            >
              <CinematicImage
                src={space.src}
                alt={space.alt}
                placeholderSlug={space.placeholderSlug}
                sizes="75vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep via-charcoal-deep/40 to-transparent" />
              <figcaption className="relative z-10 p-10">
                <span className="text-xs uppercase tracking-[0.25em] text-beige/50">
                  {space.label}
                </span>
                <p className="mt-2 font-serif text-3xl text-beige transition-transform duration-700 group-hover:translate-x-2 md:text-4xl">
                  {space.name}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
