"use client";

import { useEffect, useRef, type ReactNode } from "react";

const FINE_POINTER_QUERY =
  "(hover: hover) and (pointer: fine) and (min-width: 1024px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

// Desktop-only subtle 3D tilt of the whole page content following the
// pointer. Fixed UI (header, nav, toggle) stays outside this wrapper.
export default function TiltScene({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mql = window.matchMedia(FINE_POINTER_QUERY);
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    let raf = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;

    const isActive = () => mql.matches && !reduced.matches;

    function tick() {
      x += (targetX - x) * 0.05;
      y += (targetY - y) * 0.05;
      el!.style.setProperty("--tx", x.toFixed(4));
      el!.style.setProperty("--ty", y.toFixed(4));
      if (Math.abs(targetX - x) > 0.001 || Math.abs(targetY - y) > 0.001) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    }

    function schedule() {
      if (!raf) raf = requestAnimationFrame(tick);
    }

    function handlePointerMove(e: PointerEvent) {
      if (!isActive()) return;
      targetX = e.clientX / window.innerWidth - 0.5;
      targetY = e.clientY / window.innerHeight - 0.5;
      schedule();
    }

    function reset() {
      targetX = 0;
      targetY = 0;
      schedule();
    }

    function handleMediaChange() {
      if (!isActive()) reset();
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("blur", reset);
    document.documentElement.addEventListener("pointerleave", reset);
    mql.addEventListener("change", handleMediaChange);
    reduced.addEventListener("change", handleMediaChange);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", reset);
      document.documentElement.removeEventListener("pointerleave", reset);
      mql.removeEventListener("change", handleMediaChange);
      reduced.removeEventListener("change", handleMediaChange);
    };
  }, []);

  return (
    <div ref={ref} className="tilt-scene flex flex-1 flex-col">
      {children}
    </div>
  );
}
