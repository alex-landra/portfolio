import ProjectCard from "./ProjectCard";

const PLACEHOLDER_TEXT = "Case study coming soon.";

export default function ProjectsSection() {
  return (
    <section id="projects" className="px-6 py-10 md:py-16">
      <div className="mx-auto flex max-w-[800px] flex-col gap-6">
        <ProjectCard
          title="eventbrite"
          current
          logoSrc="/icons/eventbrite.svg"
          imageSrc="/images/eventbrite-cover.jpg"
          description="Managed the company acquisition and integration, then stayed to solo-implement the new brand design system. Now leading a four-engineer squad as PM, shipping the quality-of-life fixes that make the product feel right."
          showMore
        />
        <ProjectCard
          title="meetup"
          description={PLACEHOLDER_TEXT}
          placeholderClassName="bg-gradient-to-br from-[#3a1f1f] to-[#140c0c]"
        />
        <ProjectCard
          title="remini"
          description={PLACEHOLDER_TEXT}
          placeholderClassName="bg-gradient-to-br from-[#2a1a35] to-[#110a17]"
        />
        <ProjectCard
          title="splice"
          description={PLACEHOLDER_TEXT}
          placeholderClassName="bg-gradient-to-br from-[#12233a] to-[#070f18]"
        />
      </div>
    </section>
  );
}
