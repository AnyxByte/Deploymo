import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import { values } from "@/data/about";

export default function Values() {
  return (
    <Section tone="grey" aria-labelledby="values-title">
      <Container className="flex flex-col gap-12">
        <SectionHeading id="values-title" eyebrow="How we work" title="What makes Deploymo a different kind of staffing agency" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <article key={v.title} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-7">
              <Icon name={v.icon} size={32} stroke="#C2410C" />
              <h3 className="font-display text-xl font-bold leading-snug">{v.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{v.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
