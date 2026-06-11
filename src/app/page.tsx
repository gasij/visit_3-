"use client";

import { CustomCursor } from "@/components/effects/CustomCursor";
import { GrainOverlay } from "@/components/effects/GrainOverlay";
import { ParticleNetwork } from "@/components/effects/ParticleNetwork";
import { ScrollNoiseTransition } from "@/components/effects/ScrollNoiseTransition";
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
      <CustomCursor />
      <ParticleNetwork />
      <GrainOverlay />
      <ScrollNoiseTransition />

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
