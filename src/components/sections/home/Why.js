import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import { why } from "@/data/home";

export default function Why() {
  return (
    <Section id="why" aria-labelledby="why-title">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          id="why-title"
          eyebrow="Why Deploymo"
          title="Why brands choose Deploymo as their event manpower agency in Mumbai"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {why.map((w) => (
            <article key={w.title} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-7">
              <Icon name={w.icon} size={32} stroke="#C2410C" />
              <h3 className="font-display text-xl font-bold leading-snug">{w.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{w.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
