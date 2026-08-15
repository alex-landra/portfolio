"use client";

import { useEffect, useState } from "react";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import FloatingNav from "@/components/FloatingNav";
import ProjectsSection from "@/components/ProjectsSection";
import SectionNav from "@/components/SectionNav";

const HEADING_TEXT = "product design lead @ bending spoons";
const LIST_START_DELAY_MS = 200;

// Natural, non-uniform typing rhythm: letters are quick with light jitter,
// word breaks breathe a little longer, and there's a deliberate beat right
// before "@" to land the "@ bending spoons" part.
function getCharDelay(nextChar: string) {
  if (nextChar === "@") return 450;
  if (nextChar === " ") return 85 + Math.random() * 70;
  return 45 + Math.random() * 75;
}

function useTypewriter(text: string) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= text.length) return;
    const delay = getCharDelay(text[count]);
    const timeout = setTimeout(() => setCount((c) => c + 1), delay);
    return () => clearTimeout(timeout);
  }, [count, text]);

  return { revealed: text.slice(0, count), done: count >= text.length };
}

export default function Home() {
  const { revealed, done } = useTypewriter(HEADING_TEXT);
  const [navVisible, setNavVisible] = useState(false);

  useEffect(() => {
    if (!done) return;
    const timeout = setTimeout(() => setNavVisible(true), LIST_START_DELAY_MS);
    return () => clearTimeout(timeout);
  }, [done]);

  return (
    <div className="hero-bg flex min-h-dvh flex-col">
      <div id="home" className="flex min-h-dvh flex-col">
        <header className="flex items-center justify-between px-5 pt-5 text-[15px]">
          <span className="font-mono lowercase">alex landra</span>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <a
                href="https://www.linkedin.com/in/alex-landra/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex items-center"
              >
                <span
                  className="social-icon"
                  style={{
                    maskImage: "url(/icons/linkedin.svg)",
                    WebkitMaskImage: "url(/icons/linkedin.svg)",
                  }}
                />
              </a>
              <a
                href="https://www.instagram.com/alexxlandra_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex items-center"
              >
                <span
                  className="social-icon"
                  style={{
                    maskImage: "url(/icons/instagram.svg)",
                    WebkitMaskImage: "url(/icons/instagram.svg)",
                  }}
                />
              </a>
            </div>
            <a
              href="mailto:alex.landra997@gmail.com"
              className="group flex items-center font-mono lowercase transition-colors duration-300 hover:text-[var(--accent)]"
            >
              <span className="underline decoration-1 underline-offset-4">
                get in touch
              </span>
              <span className="ml-1 inline-block -translate-y-px opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">
                ↗
              </span>
            </a>
          </div>
        </header>

        <main className="flex flex-1 flex-col justify-center px-6">
          <h1 className="text-left font-[family-name:var(--font-serif)] text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.08] lowercase md:text-center">
            {done ? (
              <>
                product design lead{" "}
                <span className="transition-colors duration-500 hover:text-[var(--accent)]">
                  @
                </span>{" "}
                bending spoons
              </>
            ) : (
              <>
                {revealed}
                <span
                  aria-hidden
                  className="cursor-blink ml-0.5 inline-block h-[0.85em] w-[0.4em] translate-y-[0.05em] bg-[var(--foreground)] align-middle"
                />
              </>
            )}
          </h1>

          <SectionNav visible={navVisible} />
        </main>
      </div>

      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />

      <FloatingNav />
    </div>
  );
}
