"use client";

import { useEffect, useState } from "react";

const LINE1 = "design lead.";
const LINE2 = "deep in the craft.";
const FULL_TEXT = LINE1 + LINE2;
const TOTAL_CHARS = FULL_TEXT.length;
const ACCENT_WORD = "craft";

function getCharDelay(index: number) {
  if (index === LINE1.length) return 160;
  const nextChar = FULL_TEXT[index];
  if (nextChar === ".") return 110;
  if (nextChar === " ") return 30 + Math.random() * 40;
  return 18 + Math.random() * 38;
}

function useTypewriter(total: number) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= total) return;
    const timeout = setTimeout(() => setCount((c) => c + 1), getCharDelay(count));
    return () => clearTimeout(timeout);
  }, [count, total]);

  return count;
}

function TypedLine2({ typed }: { typed: string }) {
  const accentStart = LINE2.indexOf(ACCENT_WORD);
  const accentEnd = accentStart + ACCENT_WORD.length;

  return (
    <>
      {typed.slice(0, accentStart)}
      {typed.length > accentStart && (
        <span className="transition-colors duration-500 hover:text-[var(--accent)]">
          {typed.slice(accentStart, accentEnd)}
        </span>
      )}
      {typed.slice(accentEnd)}
    </>
  );
}

export default function Hero({ onDone }: { onDone?: () => void }) {
  const count = useTypewriter(TOTAL_CHARS);
  const done = count >= TOTAL_CHARS;
  const line1 = LINE1.slice(0, Math.min(count, LINE1.length));
  const line2 = LINE2.slice(0, Math.max(0, count - LINE1.length));

  useEffect(() => {
    if (done) onDone?.();
  }, [done, onDone]);

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 pb-12 text-center">
      <h1 className="min-h-[2.16em] font-[family-name:var(--font-serif)] text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.08] lowercase">
        {line1}
        {count > LINE1.length && (
          <>
            <br />
            <TypedLine2 typed={line2} />
          </>
        )}
        {!done && (
          <span
            aria-hidden
            className="cursor-blink ml-0.5 inline-block h-[0.85em] w-[0.4em] translate-y-[0.05em] bg-[var(--foreground)] align-middle"
          />
        )}
      </h1>
      <p
        className={`mt-6 max-w-[640px] font-mono text-[15px] leading-relaxed text-[var(--foreground)] transition-[opacity,translate] duration-500 ease-out ${
          done ? "translate-y-0 opacity-70" : "translate-y-3 opacity-0"
        }`}
        style={{ transitionDelay: done ? "60ms" : "0ms" }}
      >
        mentoring designers at bending spoons, shipping with AI, doing product
        management — on iconic products used by hundreds of millions.
      </p>
      <p
        className={`mt-8 inline-flex items-center gap-2 font-mono text-[13px] lowercase transition-[opacity,translate] duration-500 ease-out ${
          done ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
        style={{ transitionDelay: done ? "180ms" : "0ms" }}
      >
        <span
          aria-hidden
          className="relative inline-flex h-2 w-2 items-center justify-center"
        >
          <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-[var(--accent)] opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
        </span>
        <span className="text-[var(--foreground)] opacity-50">
          work in progress
        </span>
      </p>
    </main>
  );
}
