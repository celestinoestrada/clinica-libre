"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { KineticHeadline } from "@/components/ui/KineticHeadline";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { CARE_BLOCKS } from "@/lib/content/clinica-libre";

export function ServicesSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      gsap.from(".service-card", {
        y: 80,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 70%",
        },
      });
    },
    { scope: ref }
  );

  return (
    <section
      id="atencion"
      ref={ref}
      className="relative bg-charcoal-deep px-6 py-32 md:px-12 md:py-40"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-gold/60">Modelo de atención</p>
        <div id="services-heading">
          <KineticHeadline
            lines={["La recuperación necesita", "humanidad."]}
            as="h2"
            className="text-[clamp(2rem,6vw,4rem)]"
          />
        </div>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-beige/50">
          Nuestro enfoque integra acompañamiento humano, estabilidad emocional y atención
          especializada.
        </p>
      </div>
      <ul className="mx-auto mt-20 grid max-w-6xl gap-6 md:grid-cols-2">
        {CARE_BLOCKS.map((block) => (
          <li key={block.title}>
            <article
              className="service-card group relative overflow-hidden rounded-2xl border border-beige/10 bg-charcoal/60"
              data-cursor="1.3"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <CinematicImage
                  src={block.src}
                  alt={block.alt}
                  placeholderSlug={block.placeholderSlug}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />
              </div>
              <div className="p-8 md:p-10">
                <span className="text-xs uppercase tracking-[0.25em] text-gold/70">{block.tag}</span>
                <h3 className="mt-4 font-serif text-2xl text-beige md:text-3xl">{block.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-beige/50">{block.desc}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
