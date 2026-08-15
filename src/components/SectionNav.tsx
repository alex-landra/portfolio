"use client";

import { SECTIONS, useActiveSection } from "@/lib/useActiveSection";
import NavLink from "./NavLink";

export default function SectionNav({ visible }: { visible: boolean }) {
  const activeId = useActiveSection();

  return (
    <ul
      className="mt-8 space-y-1 text-left font-mono md:mt-10 md:text-center"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(8px)",
        transition: "opacity 320ms ease-out, transform 320ms ease-out",
      }}
    >
      {SECTIONS.map(({ id, label }) => (
        <li key={id}>
          <NavLink id={id} label={label} isActive={activeId === id} />
        </li>
      ))}
    </ul>
  );
}
