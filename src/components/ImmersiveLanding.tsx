"use client";

import { useState } from "react";
import { CinematicLoader } from "@/components/experience/CinematicLoader";
import { GrainOverlay } from "@/components/experience/GrainOverlay";
import { Navigation } from "@/components/layout/Navigation";
import { HeroSection } from "@/components/sections/HeroSection";
import { StorySection } from "@/components/sections/StorySection";
import { WhoWeAreSection } from "@/components/sections/WhoWeAreSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { HorizontalGallery } from "@/components/sections/HorizontalGallery";
import { FamiliesSection } from "@/components/sections/FamiliesSection";
import { DifferentiatorsSection } from "@/components/sections/DifferentiatorsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { FooterSection } from "@/components/sections/FooterSection";

export function ImmersiveLanding() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <CinematicLoader onComplete={() => setLoaded(true)} />}
      <GrainOverlay />
      <Navigation />
      <main className={`transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}>
        <HeroSection />
        <StorySection />
        <WhoWeAreSection />
        <PhilosophySection />
        <ServicesSection />
        <HorizontalGallery />
        <FamiliesSection />
        <DifferentiatorsSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <FooterSection />
    </>
  );
}
