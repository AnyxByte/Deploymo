import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { milestones } from "@/data/about";

export default function Milestones() {
  return (
    <Section tone="dark" aria-labelledby="milestones-title">
      <Container className="flex flex-col gap-12">
        <SectionHeading id="milestones-title" eyebrow="On record" title="Proof from the ground" dark />
        <div className="grid gap-5 md:grid-cols-3">
          {milestones.map((m) => (
            <article key={m.title} className="flex flex-col gap-3 rounded-2xl border border-line-dark bg-ink-2 p-7">
              <p className="font-display text-[48px] font-bold leading-none text-accent-soft">{m.stat}</p>
              <h3 className="font-display text-xl font-bold">{m.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted-light">{m.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
