import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import FaqList from "@/components/ui/FaqList";
import { homeFaqs } from "@/data/faqs";

export default function Faq() {
  return (
    <Section id="faq" aria-labelledby="faq-title">
      <Container narrow className="flex flex-col gap-8">
        <h2 id="faq-title" className="text-center font-display text-[clamp(30px,4vw,44px)] font-bold leading-[1.1]">
          Event staffing FAQs
        </h2>
        <FaqList items={homeFaqs} />
      </Container>
    </Section>
  );
}
