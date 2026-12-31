import Image from "next/image";
import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import QuoteForm from "@/components/forms/QuoteForm";
import { heroStats, heroTicks } from "@/data/home";
import { site, waHref } from "@/data/site";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-ink text-white"
    >
      <Image
        src="/images/background/home-hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        quality={70}
        className="-z-20 object-cover object-[60%_85%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent"
      />

      <Container className="flex flex-wrap items-center gap-14 pb-14 pt-12 sm:pb-[88px] sm:pt-[72px]">
        <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-6">
          <p className="hidden items-center gap-2 self-start sm:inline-flex rounded-full bg-[#1a2130]/80 px-3.5 backdrop-blur-sm py-1.5 text-sm font-semibold text-accent-pale">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-[#22c55e]"
            />
            {site.rating ? `★ ${site.rating} on Google · ` : ""}
            {site.yearsExperience} years · Mumbai, Navi Mumbai &amp; Thane
          </p>

          {/* The one H1 on the page, carrying the primary keyword */}
          <h1
            id="hero-title"
            className="font-display text-[clamp(40px,6vw,64px)] font-bold leading-[1.03] tracking-[-0.02em]"
          >
            Event Staffing Agency in Mumbai
          </h1>

          <p className="font-display text-[clamp(22px,2.6vw,28px)] font-semibold leading-tight text-accent-soft">
            Trained event staff, ready when you are.
          </p>

          {/* When a service page goes live, wrap its words in a <Link>, e.g.
              <Link href="/brand-promoters-mumbai" className="text-white underline">brand promoters</Link> */}
          <p className="max-w-[620px] text-[19px] leading-relaxed text-muted-light">
            Hire brand promoters, event hostesses, anchors, volunteers,
            multilingual staff and bouncers for corporate events, expos, brand
            activations and weddings. Groomed, briefed and deployed from our own
            direct network.
          </p>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href="#quote" size="lg">
              Book staff for your event{" "}
              <Icon name="arrow" size={18} width={2.2} />
            </ButtonLink>
            <ButtonLink
              href={waHref("Hi Deploymo, I need event staff urgently.")}
              variant="ghost"
              size="lg"
            >
              Need staff urgently?
            </ButtonLink>
          </div>

          <ul className="flex flex-wrap gap-x-7 gap-y-2.5 text-sm text-muted-lighter">
            {heroTicks.map((t) => (
              <li key={t}>
                <span aria-hidden="true" className="text-accent-soft">
                  ✓{" "}
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <QuoteForm />
      </Container>

      <div className="border-t border-ink-3 bg-ink/70 backdrop-blur-sm">
        <Container as="dl" className="flex flex-wrap gap-6 py-8">
          {heroStats.map((s) => (
            <div
              key={s.label}
              className="flex flex-[1_1_140px] flex-col-reverse sm:flex-[1_1_180px]"
            >
              <dt className="text-sm text-muted-lighter">{s.label}</dt>
              <dd
                className={`font-display text-[34px] font-bold sm:text-[40px] ${s.highlight ? "text-accent-soft" : ""}`}
              >
                {s.value}
              </dd>
            </div>
          ))}
        </Container>
      </div>
    </section>
  );
}
