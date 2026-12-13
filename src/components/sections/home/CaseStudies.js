import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Picture from "@/components/ui/Picture";
import { caseStudies } from "@/data/home";

export default function CaseStudies() {
  return (
    <Section id="work" tone="grey" aria-labelledby="work-title">
      <Container className="flex flex-col gap-12">
        <SectionHeading id="work-title" eyebrow="On record" title="Event staffing case studies" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((c) => (
            <article key={c.title} className="overflow-hidden rounded-2xl border border-line bg-white">
              <Picture src={c.image} alt={c.imageAlt} label={c.imageAlt || "Event photo"} />
              <div className="flex flex-col gap-2.5 p-6">
                <p className="font-display text-[44px] font-bold leading-none text-accent">{c.stat}</p>
                <h3 className="font-display text-xl font-bold leading-snug">{c.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{c.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
