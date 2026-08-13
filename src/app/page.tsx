const companies = [
  { name: "Eventbrite", current: true },
  { name: "Meetup", current: false },
  { name: "Remini", current: false },
  { name: "Splice", current: false },
];

export default function Home() {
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
                style={{ maskImage: "url(/icons/linkedin.svg)", WebkitMaskImage: "url(/icons/linkedin.svg)" }}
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
                style={{ maskImage: "url(/icons/instagram.svg)", WebkitMaskImage: "url(/icons/instagram.svg)" }}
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
          product design lead{" "}
          <span className="transition-colors duration-500 hover:text-[var(--accent)]">
            @
          </span>{" "}
          bending spoons
        </h1>

        <ul className="mt-8 space-y-1 text-left font-mono text-sm md:mt-10 md:text-center">
          {companies.map((company, i) => (
            <li
              key={company.name}
              className="transition-opacity duration-300"
              style={{
                opacity: company.current ? 1 : 1 - i * 0.28,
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
          ))}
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
