"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "about", label: "about" },
  { id: "projects", label: "projects" },
  { id: "experience", label: "experience" },
];

export default function SectionNav({ visible }: { visible: boolean }) {
  const [activeId, setActiveId] = useState("about");

  // Scrappy scrollspy: whichever section crosses the middle band of the
  // viewport becomes "active". Good enough for now; a proper floating nav
  // can replace this later.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <ul
      className="mt-8 space-y-1 text-left font-mono text-sm md:mt-10 md:text-center"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(8px)",
        transition: "opacity 320ms ease-out, transform 320ms ease-out",
      }}
    >
      {SECTIONS.map(({ id, label }) => {
        const isActive = activeId === id;
        return (
          <li key={id}>
            <a href={`#${id}`} className="group inline-flex items-center gap-1.5">
              <span
                aria-hidden
                className="hidden w-3 -translate-x-1 text-left opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:inline-block"
              >
                →
              </span>
              <span
                className={
                  isActive
                    ? "lowercase text-[var(--accent)] transition-colors duration-300"
                    : "lowercase text-[var(--foreground)] opacity-60 transition-colors duration-300 group-hover:text-[var(--accent)] group-hover:opacity-100"
                }
              >
                {label}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
