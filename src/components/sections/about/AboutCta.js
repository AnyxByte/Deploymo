import Container from "@/components/ui/Container";
import QuoteForm from "@/components/forms/QuoteForm";
import { site, telHref } from "@/data/site";

// Ends the page with the quote form, so every "Get a quote" (#quote) link works here.
export default function AboutCta() {
  return (
    <section aria-labelledby="about-cta-title" className="bg-ink text-white">
      <Container className="flex flex-wrap items-center gap-12 py-16 sm:py-24">
        <div className="flex flex-[999_1_420px] flex-col gap-4">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-pale">Work with us</p>
          <h2 id="about-cta-title" className="font-display text-[clamp(30px,4vw,44px)] font-bold leading-[1.1]">
            Planning an event in Mumbai? Let&apos;s staff it.
          </h2>
          <p className="max-w-[560px] text-lg leading-relaxed text-muted-light">
            Tell us the roles, headcount, dates and venue, and we&apos;ll send you a quote. Need people right now? Call{" "}
            <a href={telHref} className="font-semibold text-white underline hover:text-accent-pale">
              {site.phoneDisplay}
            </a>
            .
          </p>
        </div>
        <QuoteForm />
      </Container>
    </section>
  );
}
