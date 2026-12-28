import ExperienceSection from "@/components/ExperienceSection";
import FloatingNav from "@/components/FloatingNav";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import SiteHeader from "@/components/SiteHeader";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="hero-bg flex min-h-dvh flex-col">
      <section id="home" className="flex min-h-[68dvh] flex-col">
        <SiteHeader />
        <Hero />
      </section>

      <ProjectsSection />
      <ExperienceSection />

      <FloatingNav />
      <ThemeToggle />
    </div>
  );
}
