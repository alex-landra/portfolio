"use client";

import { useSyncExternalStore } from "react";
import {
  getTimeBasedTheme,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/theme";
import { useGlassPointer } from "@/lib/useGlassPointer";

const CLOCK_CHECK_MS = 60_000;
const THEME_EVENT = "themechange";

function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

// Until the user picks a theme manually, keep following the local clock.
function subscribeTheme(onChange: () => void) {
  const interval = setInterval(() => {
    if (localStorage.getItem(THEME_STORAGE_KEY)) return;
    const next = getTimeBasedTheme();
    if (document.documentElement.dataset.theme !== next) {
      document.documentElement.dataset.theme = next;
      onChange();
    }
  }, CLOCK_CHECK_MS);
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    clearInterval(interval);
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className={`absolute inset-0 h-full w-full transition-all duration-300 ${className}`}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`absolute inset-0 h-full w-full transition-all duration-300 ${className}`}
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore<Theme | null>(
    subscribeTheme,
    getThemeSnapshot,
    () => null
  );
  const glass = useGlassPointer<HTMLButtonElement>();

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem(THEME_STORAGE_KEY, next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <button
      {...glass}
      type="button"
      onClick={toggle}
      aria-label={
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      }
      className="glass-pill glass-reactive fixed bottom-6 right-6 z-50 flex h-10 w-10 cursor-pointer items-center justify-center text-[var(--foreground)] hover:text-[var(--accent)]"
      style={{
        opacity: theme ? 1 : 0,
        transition: "opacity 300ms ease-out, color 300ms, transform 250ms ease",
      }}
    >
      <span className="relative flex h-4 w-4 items-center justify-center">
        <SunIcon
          className={
            theme === "dark"
              ? "rotate-0 opacity-100"
              : "-rotate-90 opacity-0"
          }
        />
        <MoonIcon
          className={
            theme === "light"
              ? "rotate-0 opacity-100"
              : "rotate-90 opacity-0"
          }
        />
      </span>
    </button>
  );
}
