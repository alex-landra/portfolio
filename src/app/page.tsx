"use client";

import { useState } from "react";
import ExperienceSection from "@/components/ExperienceSection";
import FloatingNav from "@/components/FloatingNav";
import GridGlow from "@/components/GridGlow";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import SiteHeader from "@/components/SiteHeader";
import ThemeToggle from "@/components/ThemeToggle";
import TiltScene from "@/components/TiltScene";

export default function Home() {
  const [heroDone, setHeroDone] = useState(false);

  return (
    <div className="hero-bg relative isolate flex min-h-dvh flex-col">
      <GridGlow />
      <SiteHeader />
      <TiltScene>
        <section id="home" className="flex min-h-[68dvh] flex-col">
          <Hero onDone={() => setHeroDone(true)} />
        </section>

        <ProjectsSection visible={heroDone} />
        <ExperienceSection />
      </TiltScene>

      <FloatingNav />
      <ThemeToggle />
    </div>
  );
}
