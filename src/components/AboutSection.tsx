import Reveal from "./Reveal";

const PARAGRAPHS = [
  "Product Design Lead at Bending Spoons, currently running design for two event marketplaces (Eventbrite and Meetup). Five years of it, across a pretty wide spread of products.",
  "The greatest hits: Remini during peak virality (#1 app worldwide for weeks — terrifying and great), a full Meetup redesign designed and shipped on three clients in four months, three company acquisitions survived.",
  "I love craft as much as the next designer, but what actually moves me is impact — the measurable kind, or the quieter kind where people just love using the thing. These days I care as much about the designers I lead getting there as I do about the work itself.",
];

export default function AboutSection() {
  return (
    <section id="about" className="px-6 py-10 md:py-16">
      <div className="mx-auto max-w-[800px] space-y-4 font-mono text-[15px] leading-relaxed text-[var(--foreground)]">
        {PARAGRAPHS.map((paragraph, i) => (
          <Reveal key={paragraph} delay={i * 90}>
            <p>{paragraph}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
