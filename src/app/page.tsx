import ExperienceSection from "@/components/ExperienceSection";
import FloatingNav from "@/components/FloatingNav";
import ProjectsSection from "@/components/ProjectsSection";
import SiteHeader from "@/components/SiteHeader";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="hero-bg flex min-h-dvh flex-col">
      <section id="home" className="flex min-h-[68dvh] flex-col">
        <SiteHeader />

        <main className="flex flex-1 flex-col items-center justify-center px-6 pb-12 text-center">
          <h1 className="font-[family-name:var(--font-serif)] text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.08] lowercase">
            design lead. <br />
            deep in the{" "}
            <span className="transition-colors duration-500 hover:text-[var(--accent)]">
              craft
            </span>
            .
          </h1>
          <p className="mt-6 max-w-[640px] font-mono text-[15px] leading-relaxed text-[var(--foreground)] opacity-70">
            mentoring designers at bending spoons, shipping with AI, doing
            product management — on iconic products used by hundreds of
            millions.
          </p>
          <p className="mt-8 inline-flex items-center gap-2 font-mono text-[13px] lowercase">
            <span
              aria-hidden
              className="relative inline-flex h-2 w-2 items-center justify-center"
            >
              <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-[var(--accent)] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            </span>
            <span className="text-[var(--foreground)] opacity-50">
              work in progress
            </span>
          </p>
        </main>
      </section>

      <ProjectsSection />
      <ExperienceSection />

      <FloatingNav />
      <ThemeToggle />
    </div>
  );
}
