import Image from "next/image";
import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/Button";
import { aboutStats } from "@/data/about";

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden bg-ink text-white"
    >
      {/* Background photo + dark overlay so the text stays readable */}
      <Image
        src="/images/background/about-hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        quality={70}
        className="-z-20 object-cover object-[70%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40 max-md:bg-ink/80"
      />

      <Container className="flex flex-col gap-6 pb-14 pt-10 sm:pb-20 sm:pt-16">
        <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-pale">
          About Deploymo
        </p>
        <h1
          id="about-title"
          className="max-w-[900px] font-display text-[clamp(36px,5.5vw,60px)] font-bold leading-[1.05] tracking-[-0.02em]"
        >
          The event staffing agency Mumbai&apos;s brands call when it has to go
          right
        </h1>
        <p className="max-w-[720px] text-[19px] leading-relaxed text-muted-light">
          Deploymo supplies trained, groomed temporary staff for events, expos,
          brand activations and weddings across Mumbai, Navi Mumbai and Thane.
          Promoters, hostesses, anchors, volunteers, multilingual staff and
          bouncers, from our own direct network.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#quote" size="lg">
            Get a quote
          </ButtonLink>
          <ButtonLink href="/contact" variant="ghost" size="lg">
            Contact us
          </ButtonLink>
        </div>
      </Container>

      <div className="border-t border-ink-3 bg-ink/70 backdrop-blur-sm">
        <Container
          as="dl"
          className="grid grid-cols-2 gap-6 py-8 md:grid-cols-4"
        >
          {aboutStats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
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
