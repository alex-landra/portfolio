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
  return (
    <div className="w-full rounded-xl bg-white/5 p-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={
              current
                ? "font-mono text-base lowercase text-[var(--accent)]"
                : "font-mono text-base lowercase text-[var(--foreground)]"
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

      <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-stretch">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={`${title} project preview`}
            className="aspect-[4/5] w-full shrink-0 rounded-xl object-cover md:w-[300px]"
          />
        ) : (
          <div
            aria-hidden
            className={`aspect-[4/5] w-full shrink-0 rounded-xl md:w-[300px] ${
              placeholderClassName ?? "bg-white/10"
            }`}
          />
        )}

        <div className="flex flex-1 flex-col justify-center gap-3 font-mono text-sm text-[var(--foreground)]">
          <p className="leading-relaxed">{description}</p>
          {showMore && (
            <span className="self-end text-[var(--accent)]">more</span>
          )}
        </div>
      </div>
    </div>
  );
}
