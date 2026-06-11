"use client";

import { CustomCursor } from "@/components/effects/CustomCursor";
import { GrainOverlay } from "@/components/effects/GrainOverlay";
import { SplashCursor } from "@/components/effects/SplashCursor";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { TechStack } from "@/components/sections/TechStack";
import { Articles } from "@/components/sections/Articles";
import { Team } from "@/components/sections/Team";
import { Calculator } from "@/components/sections/Calculator";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <SmoothScroll>
      <SplashCursor
        DENSITY_DISSIPATION={1}
        VELOCITY_DISSIPATION={2}
        PRESSURE={0.1}
        CURL={3}
        SPLAT_RADIUS={0.2}
        SPLAT_FORCE={6000}
        COLOR_UPDATE_SPEED={18}
        SHADING={false}
        RAINBOW_MODE
        COLOR="#A855F7"
      />
      <CustomCursor />
      <GrainOverlay />

      <main className="relative z-10">
        <Hero />
        <Services />
        <Projects />
        <TechStack />
        <Articles />
        <Team />
        <Calculator />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
