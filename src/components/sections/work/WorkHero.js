import Container from "@/components/ui/Container";

const highlights = [
  { value: "270+", label: "volunteers in one day · Tata Mumbai Marathon", hot: true },
  { value: "200+", label: "staff in one day · Zomato" },
  { value: "40+", label: "new stores covered · Zeno Health" },
  { value: "3", label: "cities · Mumbai, Navi Mumbai, Thane" },
];

export default function WorkHero() {
  return (
    <section aria-labelledby="work-title" className="bg-ink text-white">
      <Container className="flex flex-col gap-6 pb-14 pt-10 sm:pb-20 sm:pt-16">
        <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-pale">Our work</p>
        <h1 id="work-title" className="max-w-[920px] font-display text-[clamp(36px,5.5vw,60px)] font-bold leading-[1.05] tracking-[-0.02em]">
          Event staffing projects across Mumbai
        </h1>
        <p className="max-w-[720px] text-[19px] leading-relaxed text-muted-light">
          Marathons, exhibitions, store launches, cultural evenings and festive rushes. Here&apos;s a look at the brands
          and events we&apos;ve staffed, with photos and videos from the ground.
        </p>
        <p className="font-display text-xl font-semibold text-accent-soft">Right people. Right place. Right time.</p>
      </Container>

      <div className="border-t border-ink-3">
        <Container as="dl" className="grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted-lighter">{h.label}</dt>
              <dd className={`font-display text-[34px] font-bold sm:text-[40px] ${h.hot ? "text-accent-soft" : ""}`}>{h.value}</dd>
            </div>
          ))}
        </Container>
      </div>
    </section>
  );
}
