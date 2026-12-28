"use client";

import { useEffect, useState } from "react";
import { SECTIONS } from "@/lib/sections";
import { useGlassPointer } from "@/lib/useGlassPointer";
import NavLink from "./NavLink";

// Scrappy floating nav: shows up once the hero scrolls out of view, so you
// always have a way to jump between sections. Can get a nicer treatment
// later (this is intentionally minimal for now).
export default function FloatingNav() {
  const [visible, setVisible] = useState(false);
  const glass = useGlassPointer<HTMLElement>();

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
      {...glass}
      aria-label="Section navigation"
      className={`glass-pill glass-reactive fixed inset-x-0 bottom-6 z-50 mx-auto flex w-fit items-center gap-5 px-5 py-3 font-mono transition-[opacity,translate] duration-300 ease-out ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      {SECTIONS.map(({ id, label }) => (
        <NavLink key={id} id={id} label={label} />
      ))}
    </nav>
  );
}
