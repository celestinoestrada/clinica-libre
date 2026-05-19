"use client";

import Link from "next/link";
import { useMagnetic } from "@/hooks/useMagnetic";

type Props = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

/** Botón con atracción magnética y hover táctil */
export function MagneticButton({ href, children, className = "", onClick }: Props) {
  const { ref, onMove, onLeave } = useMagnetic(0.28);

  const classes = `group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-gold/30 bg-charcoal/40 px-8 py-4 text-sm uppercase tracking-[0.2em] text-beige backdrop-blur-sm transition-colors hover:border-gold/60 hover:text-gold ${className}`;

  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-0 scale-0 rounded-full bg-gold/10 transition-transform duration-500 group-hover:scale-100" />
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        ref={ref as React.RefObject<HTMLAnchorElement>}
        className={classes}
        data-cursor="1.8"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      className={classes}
      data-cursor="1.8"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
    >
      {inner}
    </button>
  );
}
