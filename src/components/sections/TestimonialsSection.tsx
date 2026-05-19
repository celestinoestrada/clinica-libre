"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { TESTIMONIALS } from "@/lib/content/clinica-libre";

export function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      gsap.from(".testimonial-item", {
        opacity: 0,
        y: 50,
        stagger: 0.15,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 75%",
        },
      });
    },
    { scope: ref }
  );

  return (
    <section
      id="testimonios"
      ref={ref}
      className="relative bg-beige-soft px-6 py-32 text-charcoal md:px-12 md:py-40"
      aria-labelledby="testimonials-heading"
    >
      <p className="text-xs uppercase tracking-[0.3em] text-gold-muted">Testimonios</p>
      <h2 id="testimonials-heading" className="mt-4 max-w-xl font-serif text-4xl md:text-5xl">
        Historias reales de transformación y esperanza
      </h2>
      <ul className="mx-auto mt-20 grid max-w-6xl gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {TESTIMONIALS.map((q, i) => (
          <li key={i} className="testimonial-item">
            <blockquote>
              <p className="font-serif text-lg leading-relaxed italic md:text-xl">
                &ldquo;{q.text}&rdquo;
              </p>
            </blockquote>
          </li>
        ))}
      </ul>
    </section>
  );
}
