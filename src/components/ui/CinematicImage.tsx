"use client";

import Image from "next/image";
import { ImagePlaceholder } from "./ImagePlaceholder";

type Props = {
  src?: string;
  alt: string;
  placeholderSlug?: string;
  fill?: boolean;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/** Imagen optimizada o placeholder descriptivo para sustitución futura */
export function CinematicImage({
  src,
  alt,
  placeholderSlug,
  fill = true,
  className = "object-cover",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: Props) {
  if (!src && placeholderSlug) {
    return <ImagePlaceholder slug={placeholderSlug} alt={alt} className={className} fill={fill} />;
  }

  if (!src) return null;

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      className={className}
      priority={priority}
      sizes={sizes}
      quality={85}
    />
  );
}
