import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import QuoteForm from "@/components/forms/QuoteForm";
import { site, telHref, waHref } from "@/data/site";

function ContactMethod({ href, icon, label, value, iconBg = "bg-accent" }) {
  return (
    <li>
      <a
        href={href}
        className="flex items-center gap-4 rounded-2xl border border-line-dark bg-ink-2 px-5 py-4 text-white no-underline transition-colors hover:border-accent-soft hover:text-white"
      >
        <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${iconBg}`}>
          <Icon name={icon} size={22} />
        </span>
        <span>
          <span className="block text-[13px] text-muted-lighter">{label}</span>
          <span className="block break-words text-base font-semibold sm:text-lg">{value}</span>
        </span>
      </a>
    </li>
  );
}

export default function ContactHero() {
  return (
    <section aria-labelledby="contact-title" className="bg-ink text-white">
      <Container className="flex flex-wrap items-start gap-12 pb-14 pt-10 sm:pb-20 sm:pt-16">
        <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-[22px]">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-pale">Contact Deploymo</p>
          <h1 id="contact-title" className="font-display text-[clamp(36px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em]">
            Hire event staff in Mumbai: talk to us
          </h1>
          <p className="max-w-[620px] text-[19px] leading-relaxed text-muted-light">
            Tell us the roles, headcount, dates and venue. We&apos;ll send you a quote for promoters, hostesses,
            anchors, volunteers, multilingual staff or bouncers, anywhere in Mumbai, Navi Mumbai and Thane.
          </p>
          <ul className="mt-2 flex max-w-[520px] flex-col gap-3">
            <ContactMethod href={telHref} icon="phone" label="Call us" value={site.phoneDisplay} />
            <ContactMethod
              href={waHref("Hi Deploymo, I need event staff.")}
              icon="whatsapp"
              label="WhatsApp"
              value="Send your brief"
              iconBg="bg-wa"
            />
            <ContactMethod
              href={`mailto:${site.email}?subject=${encodeURIComponent("Event staff requirement")}`}
              icon="chat"
              label="Email"
              value={site.email}
            />
          </ul>
        </div>
        <QuoteForm />
      </Container>
    </section>
  );
}
