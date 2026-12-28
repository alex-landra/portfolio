"use client";

import { useGlassPointer } from "@/lib/useGlassPointer";

type ProjectCardProps = {
  title: string;
  current?: boolean;
  imageSrc?: string;
  placeholderClassName?: string;
  description: string;
};

export default function ProjectCard({
  title,
  current,
  imageSrc,
  placeholderClassName,
  description,
}: ProjectCardProps) {
  const glass = useGlassPointer<HTMLDivElement>();

  return (
    <div
      {...glass}
      className="glass-panel glass-reactive group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-[var(--glass-border)] p-3 transition-colors duration-300 hover:border-[var(--glass-border-hover)]"
    >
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
      </div>

      <div className="relative mt-3 overflow-hidden rounded-lg">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={`${title} project preview`}
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            aria-hidden
            className={`aspect-[4/3] w-full ${
              placeholderClassName ?? "bg-white/10"
            }`}
          />
        )}
      </div>

      <div className="relative mt-3 flex flex-1 flex-col justify-between gap-2 text-[14px] text-[var(--foreground)]">
        <p className="leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
