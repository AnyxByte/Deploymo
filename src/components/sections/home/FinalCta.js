import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/Button";
import { waHref } from "@/data/site";

export default function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="bg-accent text-white">
      <Container className="flex flex-wrap items-center justify-between gap-8 py-16 sm:py-[72px]">
        <div className="flex flex-[1_1_520px] flex-col gap-3">
          <h2 id="cta-title" className="font-display text-[clamp(30px,4vw,44px)] font-bold leading-[1.1]">
            Your event is coming. Your staff should be too.
          </h2>
          <p className="text-lg text-[#ffedd5]">Tell us what you need. We&apos;ll send you a quote today.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#quote" variant="dark" size="lg">Get a quote</ButtonLink>
          <ButtonLink href={waHref("Hi Deploymo, I need event staff.")} variant="white" size="lg">WhatsApp us</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
