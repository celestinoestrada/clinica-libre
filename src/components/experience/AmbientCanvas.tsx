"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const ParticlesScene = dynamic(
  () => import("./ParticlesScene").then((m) => m.ParticlesScene),
  { ssr: false }
);

/** Canvas WebGL con partículas atmosféricas — lazy loaded */
export function AmbientCanvas({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 ${className}`} aria-hidden>
      <Suspense fallback={null}>
        <ParticlesScene />
      </Suspense>
    </div>
  );
}
