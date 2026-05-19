"use client";

import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { AmbientCanvas } from "@/components/experience/AmbientCanvas";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { useMousePosition } from "@/hooks/useMousePosition";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { IMAGES } from "@/lib/content/clinica-libre";
import { SITE } from "@/lib/constants";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gradientRef = useRef<HTMLDivElement>(null);
  const mouse = useMousePosition(0.06);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const tick = () => {
      const g = gradientRef.current;
      if (g) {
        gsap.to(g, {
          x: mouse.current.x * 20,
          y: mouse.current.y * 12,
          duration: 1.2,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, mouse]);

  useGSAP(
    () => {
      registerGsapPlugins();
      const tl = gsap.timeline({ delay: 2.4 });

      tl.from(".hero-eyebrow", { y: 30, opacity: 0, duration: 1, ease: "power3.out" })
        .from(
          ".hero-line",
          { yPercent: 120, opacity: 0, rotateX: -8, stagger: 0.1, duration: 1.4, ease: "power4.out" },
          "-=0.5"
        )
        .from(".hero-sub", { y: 24, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.7")
        .from(".hero-support", { y: 20, opacity: 0, duration: 0.9, ease: "power3.out" }, "-=0.6")
        .from(".hero-cta", { y: 20, opacity: 0, duration: 0.9, ease: "power3.out" }, "-=0.5");

      gsap.to(".hero-scroll-hint", {
        y: 8,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] items-end overflow-hidden pb-24 md:items-center md:pb-0"
      aria-label="Inicio"
    >
      <div className="absolute inset-0">
        <CinematicImage
          src={IMAGES.hero.src}
          alt={IMAGES.hero.alt}
          priority
          sizes="100vw"
          className="object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep via-charcoal-deep/70 to-charcoal-deep/30" />
        <div className="absolute inset-0 bg-charcoal-deep/40" />
      </div>

      <div
        ref={gradientRef}
        className="pointer-events-none absolute inset-0 z-[1] opacity-40"
        aria-hidden
      >
        {!reduced && <AmbientCanvas className="opacity-40 mix-blend-soft-light" />}
      </div>

      <div className="noise-overlay pointer-events-none absolute inset-0 z-[2] opacity-[0.04]" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <p className="hero-eyebrow mb-6 text-xs uppercase tracking-[0.35em] text-gold/90">
          {SITE.tagline}
        </p>
        <div className="max-w-5xl">
          <h1 className="font-serif text-[clamp(2.5rem,10vw,7rem)] font-light leading-[0.95] text-beige">
            <span className="hero-line block overflow-hidden">
              <span className="inline-block">Recuperar tu vida</span>
            </span>
            <span className="hero-line block overflow-hidden">
              <span className="inline-block italic text-gold/95">sí es posible.</span>
            </span>
          </h1>
        </div>
        <p className="hero-sub mt-8 max-w-xl text-base leading-relaxed text-beige/80 md:text-lg">
          Un espacio diseñado para ayudarte a reconstruirte física, emocional y mentalmente.
        </p>
        <p className="hero-support mt-4 max-w-lg text-sm leading-relaxed text-beige/55">
          Atención integral, acompañamiento humano y un entorno pensado para comenzar una nueva etapa.
        </p>
        <div className="hero-cta mt-12 flex flex-wrap gap-4 md:gap-6">
          <MagneticButton href="#contacto">Hablar con un especialista</MagneticButton>
          <MagneticButton href="#filosofia">Conocer más</MagneticButton>
        </div>
      </div>

      <div
        className="hero-scroll-hint absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-beige/40"
        aria-hidden
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Descubrir</span>
        <span className="h-10 w-px bg-gradient-to-b from-gold/50 to-transparent" />
      </div>
    </section>
  );
}
