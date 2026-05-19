"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SITE } from "@/lib/constants";

const footerLinks = [
  { href: "#filosofia", label: "Filosofía" },
  { href: "#atencion", label: "Atención" },
  { href: "#instalaciones", label: "Instalaciones" },
  { href: "#contacto", label: "Contacto" },
];

export function FooterSection() {
  return (
    <footer className="border-t border-beige/10 bg-charcoal-deep px-6 py-20 md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 md:flex-row md:items-end md:justify-between">
        <div>
          <BrandLogo width={220} height={66} className="max-h-16 opacity-90" />
          <p className="mt-6 max-w-xs text-sm text-beige/40">{SITE.description}</p>
        </div>
        <nav aria-label="Pie de página">
          <ul className="flex flex-wrap gap-8">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-xs uppercase tracking-[0.2em] text-beige/50 transition-colors hover:text-gold"
                  data-cursor="1.3"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-xs text-beige/30">
          © {new Date().getFullYear()} {SITE.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
