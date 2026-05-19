type Props = {
  slug: string;
  alt: string;
  fill?: boolean;
  className?: string;
};

/** Placeholder editorial — sustituir por /public/images/placeholders/{slug}.webp */
export function ImagePlaceholder({ slug, alt, fill = true, className = "" }: Props) {
  const label = slug.replace(/-/g, " ");

  return (
    <div
      className={`${fill ? "absolute inset-0" : "relative h-full w-full"} flex flex-col items-center justify-center bg-gradient-to-br from-charcoal via-charcoal-deep to-charcoal ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="absolute inset-0 opacity-30">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id={`grid-${slug}`} width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M32 0H0V32"
                fill="none"
                stroke="rgba(184,160,120,0.08)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${slug})`} />
        </svg>
      </div>
      <p className="relative z-10 px-6 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-gold/50">
        Imagen pendiente
      </p>
      <p className="relative z-10 mt-2 max-w-xs px-6 text-center text-xs text-beige/40">{label}</p>
      <p className="relative z-10 mt-4 px-6 text-center text-[10px] text-beige/25">
        /images/placeholders/{slug}.webp
      </p>
    </div>
  );
}
