"use client";

import type { ReactNode } from "react";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { CursorProvider } from "./CursorProvider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <SmoothScrollProvider>
      <CursorProvider>{children}</CursorProvider>
    </SmoothScrollProvider>
  );
}
