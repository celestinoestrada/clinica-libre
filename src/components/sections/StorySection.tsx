"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { KineticHeadline } from "@/components/ui/KineticHeadline";
import { HUMAN_REALITY_CHAPTERS } from "@/lib/content/clinica-libre";

/** Realidad humana — narrativa con scroll pinneado */
export function StorySection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const track = trackRef.current;
      const pin = pinRef.current;
      if (!track || !pin) return;

      gsap.to(track, {
        y: () => -(track.scrollHeight - window.innerHeight),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          pin: true,
          scrub: 1,
          end: () => `+=${track.scrollHeight - window.innerHeight}`,
          anticipatePin: 1,
        },
      });
    },
    { scope: pinRef }
  );

  return (
    <section id="realidad" className="relative bg-charcoal" aria-labelledby="story-heading">
      <div className="px-6 py-32 md:px-12">
        <div id="story-heading">
          <KineticHeadline
            lines={["La adicción no afecta", "solamente a una persona."]}
            as="h2"
            className="text-[clamp(2rem,7vw,4.5rem)]"
          />
        </div>
      </div>
      <div ref={pinRef} className="relative h-screen overflow-hidden">
        <div ref={trackRef}>
          {HUMAN_REALITY_CHAPTERS.map((ch) => (
            <article
              key={ch.num}
              className="flex h-screen items-center justify-center px-6 md:px-12"
            >
              <div className="mx-auto max-w-3xl text-center">
                <span className="mb-6 block font-mono text-sm text-gold/60">{ch.num}</span>
                <h3 className="mb-8 font-serif text-4xl text-beige md:text-6xl">{ch.title}</h3>
                <p className="text-lg leading-relaxed text-beige/55 md:text-xl">{ch.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
