"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { DIFFERENTIATORS } from "@/lib/content/clinica-libre";

export function DifferentiatorsSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      gsap.from(".diff-item", {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      className="border-y border-beige/10 bg-charcoal-deep px-6 py-24 md:px-12 md:py-32"
      aria-label="Diferenciadores"
    >
      <ul className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {DIFFERENTIATORS.map((item) => (
          <li key={item.title} className="diff-item">
            <h3 className="font-serif text-xl text-beige">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-beige/45">{item.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
