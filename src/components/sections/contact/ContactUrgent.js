import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/Button";
import { site, telHref, waHref } from "@/data/site";

export default function ContactUrgent() {
  return (
    <section aria-labelledby="urgent-title" className="border-y border-accent-line bg-accent-bg text-ink">
      <Container className="flex flex-wrap items-center gap-12 py-16 sm:py-[72px]">
        <div className="flex flex-[1_1_420px] flex-col items-start gap-4">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent">Event already started?</p>
          <h2 id="urgent-title" className="font-display text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.1]">
            Urgent event staff in Mumbai within 30 minutes
          </h2>
          <p className="text-base leading-relaxed text-muted">
            Don&apos;t fill in a form. Call us directly with the role, headcount and venue, and we&apos;ll deploy from
            our pool nearest to you.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={telHref} variant="dark" size="lg">Call {site.phoneDisplay}</ButtonLink>
          <ButtonLink href={waHref("URGENT: Hi Deploymo, I need event staff now.")} size="lg">WhatsApp now</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
