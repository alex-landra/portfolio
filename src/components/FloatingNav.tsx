"use client";

import { useEffect, useState } from "react";
import { SECTIONS, useActiveSection } from "@/lib/useActiveSection";
import NavLink from "./NavLink";

// Scrappy floating nav: shows up once the hero scrolls out of view, so you
// always have a way to jump between sections. Can get a nicer treatment
// later (this is intentionally minimal for now).
export default function FloatingNav() {
  const activeId = useActiveSection();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="glass-panel fixed inset-x-0 bottom-6 z-50 mx-auto flex w-fit items-center gap-5 rounded-full border border-white/10 px-5 py-3 font-mono"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(12px)",
        transition: "opacity 300ms ease-out, transform 300ms ease-out",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      {SECTIONS.map(({ id, label }) => (
        <NavLink key={id} id={id} label={label} isActive={activeId === id} />
      ))}
    </nav>
  );
}
