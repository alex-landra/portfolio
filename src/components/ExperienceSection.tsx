import Reveal from "./Reveal";

const ENTRIES = [
  {
    role: "product design lead @ bending spoons",
    dates: "2024 • now",
  },
  {
    role: "product designer @ bending spoons",
    dates: "2022 • 2024",
  },
  {
    role: "product designer @ prontopro",
    dates: "2021 • 2022",
  },
  {
    role: "msc digital & interaction design @ politecnico di milano",
    dates: "2019 • 2022",
  },
  {
    role: "bs industrial design @ politecnico di milano",
    dates: "2016 • 2019",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="px-6 pt-10 pb-32 md:pt-16 md:pb-36">
      <div className="mx-auto flex max-w-[800px] flex-col gap-3">
        {ENTRIES.map((entry, i) => (
          <Reveal key={entry.role} delay={i * 70}>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 shrink-0 bg-[var(--foreground)]"
                />
                <span className="text-[15px] lowercase text-[var(--foreground)]">
                  {entry.role}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 opacity-0" />
                <span className="text-[15px] lowercase text-[var(--foreground)] opacity-50">
                  {entry.dates}
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
