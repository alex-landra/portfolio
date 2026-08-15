"use client";

import { useState } from "react";

type ProjectCardProps = {
  title: string;
  current?: boolean;
  logoSrc?: string;
  imageSrc?: string;
  placeholderClassName?: string;
  description: string;
  showMore?: boolean;
};

export default function ProjectCard({
  title,
  current,
  logoSrc,
  imageSrc,
  placeholderClassName,
  description,
  showMore,
}: ProjectCardProps) {
  const [aura, setAura] = useState({ x: 50, y: 50, opacity: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setAura({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      opacity: 1,
    });
  }

  function handleMouseLeave() {
    setAura((prev) => ({ ...prev, opacity: 0 }));
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-panel relative w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 p-3 transition-colors duration-300 hover:border-white/20"
    >
      {/* Cursor-following aura */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: aura.opacity,
          background: `radial-gradient(360px circle at ${aura.x}% ${aura.y}%, rgba(184, 255, 117, 0.12), transparent 70%)`,
        }}
      />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={
              current
                ? "text-[15px] lowercase text-[var(--accent)]"
                : "text-[15px] lowercase text-[var(--foreground)]"
            }
          >
            {title}
          </span>
          {current && (
            <span
              aria-hidden
              className="relative inline-flex h-3 w-3 shrink-0 items-center justify-center"
            >
              <span className="absolute inline-flex h-1.5 w-1.5 animate-ping rounded-full bg-[var(--accent)] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            </span>
          )}
        </div>
        {logoSrc && (
          <img
            src={logoSrc}
            alt=""
            aria-hidden
            className="h-6 w-5 shrink-0 object-contain"
          />
        )}
      </div>

      <div className="relative mt-3 flex flex-col gap-3 md:flex-row md:items-stretch">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={`${title} project preview`}
            className="aspect-[4/5] w-full min-w-0 rounded-xl object-cover md:flex-1"
          />
        ) : (
          <div
            aria-hidden
            className={`aspect-[4/5] w-full min-w-0 rounded-xl md:flex-1 ${
              placeholderClassName ?? "bg-white/10"
            }`}
          />
        )}

        <div className="flex min-w-0 flex-col justify-between gap-3 text-[15px] text-[var(--foreground)] md:flex-1">
          <p className="leading-relaxed">{description}</p>
          {showMore && (
            <span className="self-end text-[var(--accent)]">more</span>
          )}
        </div>
      </div>
    </div>
  );
}
