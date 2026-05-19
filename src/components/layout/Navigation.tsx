"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { gsap } from "@/lib/animations/gsap";
import { BrandLogo } from "@/components/ui/BrandLogo";

const links = [
  { href: "#filosofia", label: "Filosofía" },
  { href: "#atencion", label: "Modelo de Atención" },
  { href: "#instalaciones", label: "Instalaciones" },
  { href: "#familias", label: "Familias" },
  { href: "#testimonios", label: "Testimonios" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    gsap.from(".nav-item", { y: -20, opacity: 0, stagger: 0.08, delay: 2.2, duration: 1, ease: "power3.out" });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-6 py-5 transition-all duration-700 md:px-12 ${
        scrolled ? "bg-charcoal-deep/85 py-3 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between" aria-label="Principal">
        <Link href="#inicio" className="nav-item shrink-0" data-cursor="1.5">
          <BrandLogo width={200} height={60} priority className="max-h-12 md:max-h-14" />
        </Link>
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="nav-item text-xs uppercase tracking-[0.15em] text-beige/70 transition-colors hover:text-gold"
                data-cursor="1.4"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="#contacto"
          className="nav-item text-xs uppercase tracking-[0.15em] text-gold"
          data-cursor="1.6"
        >
          Contacto
        </Link>
      </nav>
    </header>
  );
}
