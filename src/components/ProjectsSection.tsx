import ProjectCard from "./ProjectCard";

const PROJECTS = [
  {
    title: "eventbrite",
    current: true,
    imageSrc: "/images/eventbrite-cover.jpg",
    description:
      "Managed the company acquisition and integration, then stayed to solo-implement the new brand design system. Now leading a four-engineer squad as PM, shipping the quality-of-life fixes that make the product feel right.",
  },
  {
    title: "meetup",
    description:
      "Worked on product and growth features, then led the 2025 redesign across three clients — web and the iOS and Android apps. Designed and shipped in four months.",
    placeholderClassName: "bg-gradient-to-br from-[#3a1f1f] to-[#140c0c]",
  },
  {
    title: "remini",
    description:
      "Shipped a spread of new features, redesigned the navigation and icon pack, and worked on the AI photo features that went viral in 2023 — making Remini the #1 app worldwide for weeks.",
    placeholderClassName: "bg-gradient-to-br from-[#2a1a35] to-[#110a17]",
  },
  {
    title: "splice",
    description:
      "Worked on one of the top apps in the Bending Spoons portfolio in 2022. Focused on monetization and the product features built for new users.",
    placeholderClassName: "bg-gradient-to-br from-[#12233a] to-[#070f18]",
  },
];

export default function ProjectsSection({ visible = true }: { visible?: boolean }) {
  return (
    <section id="projects" className="px-6 pb-10 md:pb-16">
      <div className="mx-auto grid max-w-[820px] grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5">
        {PROJECTS.map((project, i) => (
          <div
            key={project.title}
            className={`h-full transition-[opacity,translate] duration-500 ease-out ${
              visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: visible ? `${i * 90}ms` : "0ms" }}
          >
            <ProjectCard {...project} />
          </div>
        ))}
      </div>
    </section>
  );
}
