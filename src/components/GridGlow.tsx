"use client";

import { useEffect, useRef } from "react";

const FINE_POINTER_QUERY =
  "(hover: hover) and (pointer: fine) and (min-width: 1024px)";

// Desktop-only luminous highlight that only lights up the background grid
// lines around the cursor. Follows the pointer with a soft trailing lerp.
export default function GridGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mql = window.matchMedia(FINE_POINTER_QUERY);
    let raf = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let started = false;

    function tick() {
      x += (targetX - x) * 0.18;
      y += (targetY - y) * 0.18;
      el!.style.setProperty("--gx", `${x}px`);
      el!.style.setProperty("--gy", `${y}px`);
      if (Math.abs(targetX - x) > 0.5 || Math.abs(targetY - y) > 0.5) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    }

    function handlePointerMove(e: PointerEvent) {
      if (!mql.matches) return;
      targetX = e.pageX;
      targetY = e.pageY;
      if (!started) {
        x = targetX;
        y = targetY;
        started = true;
      }
      el!.classList.add("is-active");
      if (!raf) raf = requestAnimationFrame(tick);
    }

    function deactivate() {
      el!.classList.remove("is-active");
    }

    function handleMediaChange() {
      if (!mql.matches) deactivate();
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("blur", deactivate);
    document.documentElement.addEventListener("pointerleave", deactivate);
    mql.addEventListener("change", handleMediaChange);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", deactivate);
      document.documentElement.removeEventListener("pointerleave", deactivate);
      mql.removeEventListener("change", handleMediaChange);
    };
  }, []);

  return <div ref={ref} aria-hidden className="grid-glow" />;
}
