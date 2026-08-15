import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

const PLACEHOLDER_TEXT = "Case study coming soon.";

const PROJECTS = [
  {
    title: "eventbrite",
    current: true,
    logoSrc: "/icons/eventbrite.svg",
    imageSrc: "/images/eventbrite-cover.jpg",
    description:
      "Managed the company acquisition and integration, then stayed to solo-implement the new brand design system. Now leading a four-engineer squad as PM, shipping the quality-of-life fixes that make the product feel right.",
    showMore: true,
  },
  {
    title: "meetup",
    description: PLACEHOLDER_TEXT,
    placeholderClassName: "bg-gradient-to-br from-[#3a1f1f] to-[#140c0c]",
  },
  {
    title: "remini",
    description: PLACEHOLDER_TEXT,
    placeholderClassName: "bg-gradient-to-br from-[#2a1a35] to-[#110a17]",
  },
  {
    title: "splice",
    description: PLACEHOLDER_TEXT,
    placeholderClassName: "bg-gradient-to-br from-[#12233a] to-[#070f18]",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="px-6 py-10 md:py-16">
      <div className="mx-auto flex max-w-[800px] flex-col gap-6">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.title} delay={i * 90}>
            <ProjectCard {...project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
