import Image from "next/image";
import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/Button";

const highlights = [
  { value: "500+", label: "staff deployable in a single day", hot: true },
  { value: "200+", label: "staff in one day · Zomato" },
  { value: "40+", label: "new stores covered · Zeno Health" },
  { value: "3", label: "cities · Mumbai, Navi Mumbai, Thane" },
];

export default function WorkHero() {
  return (
    <section
      aria-labelledby="work-title"
      className="relative isolate overflow-hidden bg-ink text-white"
    >
      {/* Background photo + overlays (same look as Home, About and Contact) */}
      <Image
        src="/images/background/work-hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        quality={70}
        className="-z-20 object-cover object-[70%_90%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/55 max-md:bg-ink/80"
      />
      {/* Fades the photo into the stats bar, so there is no hard line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink to-transparent"
      />

      {/* Taller on desktop so the photo has room, like the other heroes */}
      <Container className="flex flex-col justify-center gap-6 pb-14 pt-10 sm:pb-20 sm:pt-16 lg:min-h-[640px]">
        <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-pale">
          Our work
        </p>
        <h1
          id="work-title"
          className="max-w-[920px] font-display text-[clamp(36px,5.5vw,60px)] font-bold leading-[1.05] tracking-[-0.02em]"
        >
          Event staffing projects across Mumbai
        </h1>
        <p className="max-w-[720px] text-[19px] leading-relaxed text-muted-light">
          Marathons, exhibitions, store launches, cultural evenings and festive
          rushes. Here&apos;s a look at the brands and events we&apos;ve
          staffed, with photos and videos from the ground.
        </p>
        <p className="font-display text-xl font-semibold text-accent-soft">
          Right people. Right place. Right time.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <ButtonLink href="#projects-title" size="lg">
            See our projects
          </ButtonLink>
          <ButtonLink href="#quote" variant="ghost" size="lg">
            Get a quote
          </ButtonLink>
        </div>
      </Container>

      <div className="border-t border-ink-3 bg-ink/70 backdrop-blur-sm">
        <Container
          as="dl"
          className="grid grid-cols-2 gap-6 py-10 lg:grid-cols-4"
        >
          {highlights.map((h) => (
            <div key={h.label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted-lighter">{h.label}</dt>
              <dd
                className={`font-display text-[34px] font-bold sm:text-[40px] ${h.hot ? "text-accent-soft" : ""}`}
              >
                {h.value}
              </dd>
            </div>
          ))}
        </Container>
      </div>
    </section>
  );
}
