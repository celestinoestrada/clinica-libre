import Image from "next/image";
import { IMAGES } from "@/lib/content/clinica-libre";

type Props = {
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
};

/** Logo Clínica Libre — PNG transparente */
export function BrandLogo({
  className = "",
  width = 180,
  height = 56,
  priority = false,
}: Props) {
  return (
    <Image
      src={IMAGES.logo.src}
      alt={IMAGES.logo.alt}
      width={width}
      height={height}
      priority={priority}
      className={`h-auto max-h-14 w-auto object-contain object-left ${className}`}
    />
  );
}
