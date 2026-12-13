import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/home";

export default function Process() {
  return (
    <Section id="process" aria-labelledby="process-title">
      <Container className="flex flex-col gap-12">
        <SectionHeading id="process-title" eyebrow="How it works" title="How to hire event staff in Mumbai with Deploymo" />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s, i) => {
            const last = i === processSteps.length - 1;
            return (
              <li key={s.n} className={`flex flex-col gap-3 border-t-[3px] pt-5 ${last ? "border-ink" : "border-accent"}`}>
                <span aria-hidden="true" className={`font-display text-[15px] font-bold ${last ? "text-ink" : "text-accent"}`}>
                  {s.n}
                </span>
                <h3 className="font-display text-xl font-bold leading-snug">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
