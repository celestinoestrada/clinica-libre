"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SITE } from "@/lib/constants";

export function CtaSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      gsap.from(".cta-content", {
        scale: 0.95,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });

      gsap.to(".cta-orb", {
        rotate: 360,
        duration: 40,
        repeat: -1,
        ease: "none",
      });
    },
    { scope: ref }
  );

  return (
    <section
      id="contacto"
      ref={ref}
      className="relative overflow-hidden bg-charcoal-deep px-6 py-40 md:px-12"
      aria-label="Contacto"
    >
      <div
        className="cta-orb pointer-events-none absolute left-1/2 top-1/2 h-[min(80vw,600px)] w-[min(80vw,600px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(184,160,120,0.2)_0%,transparent_65%)] blur-3xl"
        aria-hidden
      />
      <div className="cta-content relative z-10 mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-gold/70">Primer paso</p>
        <h2 className="mt-6 font-serif text-[clamp(2.5rem,7vw,4.5rem)] leading-tight text-beige">
          Dar el primer paso
          <br />
          <span className="italic text-gold/90">puede cambiarlo todo</span>
        </h2>
        <p className="mx-auto mt-8 max-w-md text-sm text-beige/50">
          Recibe información sobre nuestros procesos de atención y acompañamiento.
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <MagneticButton href={`mailto:${SITE.contactEmail}`}>Solicitar información</MagneticButton>
          <MagneticButton href={`mailto:${SITE.contactEmail}`}>Hablar ahora</MagneticButton>
        </div>
      </div>
    </section>
  );
}
