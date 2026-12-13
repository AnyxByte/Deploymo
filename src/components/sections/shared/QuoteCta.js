import Container from "@/components/ui/Container";
import QuoteForm from "@/components/forms/QuoteForm";
import { site, telHref } from "@/data/site";

// Dark section with the quote form, so every "Get a quote" (#quote) link on
// the page lands somewhere. Reusable on any page.
export default function QuoteCta({
  eyebrow = "Work with us",
  title = "Planning an event in Mumbai? Let's staff it.",
  text = "Tell us the roles, headcount, dates and venue, and we'll send you a quote.",
}) {
  return (
    <section aria-labelledby="quote-cta-title" className="bg-ink text-white">
      <Container className="flex flex-wrap items-center gap-12 py-16 sm:py-24">
        <div className="flex flex-[999_1_420px] flex-col gap-4">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-pale">{eyebrow}</p>
          <h2 id="quote-cta-title" className="font-display text-[clamp(30px,4vw,44px)] font-bold leading-[1.1]">
            {title}
          </h2>
          <p className="max-w-[560px] text-lg leading-relaxed text-muted-light">
            {text} Need people right now? Call{" "}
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
