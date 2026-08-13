"use client";

import { useEffect, useState } from "react";

const HEADING_TEXT = "product design lead @ bending spoons";
const LIST_START_DELAY_MS = 200;
const LIST_STAGGER_MS = 90;

const companies = [
  { name: "Eventbrite", current: true },
  { name: "Meetup", current: false },
  { name: "Remini", current: false },
  { name: "Splice", current: false },
];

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
  const [listVisible, setListVisible] = useState(false);

  useEffect(() => {
    if (!done) return;
    const timeout = setTimeout(
      () => setListVisible(true),
      LIST_START_DELAY_MS
    );
    return () => clearTimeout(timeout);
  }, [done]);

  return (
    <div className="hero-bg flex min-h-dvh flex-col">
      <header className="flex items-center justify-between px-5 pt-5 text-sm">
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

        <ul className="mt-8 space-y-1 text-left font-mono text-sm md:mt-10 md:text-center">
          {companies.map((company, i) => {
            const restingOpacity = company.current ? 1 : 1 - i * 0.28;
            return (
              <li
                key={company.name}
                style={{
                  opacity: listVisible ? restingOpacity : 0,
                  transform: listVisible ? "translateY(0)" : "translateY(8px)",
                  transition: `opacity 320ms ease-out ${
                    i * LIST_STAGGER_MS
                  }ms, transform 320ms ease-out ${i * LIST_STAGGER_MS}ms`,
                }}
              >
                <span className="group inline-flex cursor-default items-center gap-1.5">
                  <span
                    aria-hidden
                    className="hidden w-3 -translate-x-1 text-left opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:inline-block"
                  >
                    →
                  </span>
                  <span
                    className={
                      company.current
                        ? "lowercase text-[var(--accent)]"
                        : "lowercase transition-colors duration-300 group-hover:text-[var(--accent)]"
                    }
                  >
                    {company.name}
                  </span>
                  {company.current ? (
                    <span
                      aria-hidden
                      className="relative inline-flex h-3 w-3 shrink-0 items-center justify-center"
                    >
                      <span className="absolute inline-flex h-1.5 w-1.5 animate-ping rounded-full bg-[var(--accent)] opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    </span>
                  ) : (
                    <span aria-hidden className="inline-block h-3 w-3 shrink-0" />
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </main>

      <footer className="px-5 pb-5 text-sm">
        <p className="text-left font-mono lowercase md:text-right">
          work in progress
          <span
            aria-hidden
            className="cursor-blink ml-1 inline-block h-[0.9em] w-[0.5em] translate-y-[0.1em] bg-[var(--foreground)] align-middle"
          />
        </p>
      </footer>
    </div>
  );
}
