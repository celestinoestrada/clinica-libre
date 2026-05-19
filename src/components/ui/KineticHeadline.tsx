"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { animateHeadlineLines } from "@/lib/animations/timelines";
import { registerGsapPlugins } from "@/lib/animations/gsap";

type Props = {
  lines: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
};

/** Titular editorial con líneas animadas al scroll */
export function KineticHeadline({ lines, as: Tag = "h2", className = "" }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (ref.current) animateHeadlineLines(ref.current);
    },
    { scope: ref }
  );

  return (
    <Tag
      ref={ref}
      className={`font-serif font-light leading-[0.95] tracking-tight text-beige ${className}`}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <span data-line className="inline-block">
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
