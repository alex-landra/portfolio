export default function NavLink({
  id,
  label,
  isActive,
}: {
  id: string;
  label: string;
  isActive: boolean;
}) {
  return (
    <a href={`#${id}`} className="group inline-flex items-center gap-1.5">
      <span
        aria-hidden
        className="hidden w-3 -translate-x-1 text-left opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:inline-block"
      >
        →
      </span>
      <span
        className={
          isActive
            ? "text-[15px] lowercase text-[var(--accent)] transition-colors duration-300"
            : "text-[15px] lowercase text-[var(--foreground)] opacity-60 transition-colors duration-300 group-hover:text-[var(--accent)] group-hover:opacity-100"
        }
      >
        {label}
      </span>
    </a>
  );
}
