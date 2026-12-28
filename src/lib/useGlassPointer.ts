"use client";

import type { PointerEvent } from "react";

// Tracks the pointer inside an element as CSS variables so the glass
// highlight can follow the cursor without re-rendering on every move.
export function useGlassPointer<T extends HTMLElement>() {
  function onPointerMove(e: PointerEvent<T>) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--px", `${x - 0.5}`);
    el.style.setProperty("--py", `${y - 0.5}`);
  }

  return { onPointerMove };
}
