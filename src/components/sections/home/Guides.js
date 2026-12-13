import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Picture from "@/components/ui/Picture";
import { guides } from "@/data/home";

export default function Guides() {
  return (
    <Section tone="grey" aria-labelledby="guides-title">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="guides-title" className="font-display text-[clamp(30px,4vw,44px)] font-bold leading-[1.1]">
            Guides for hiring event staff
          </h2>
          <Link href="/blog" className="font-semibold text-accent hover:text-accent-dark">All guides →</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <article key={g.href} className="overflow-hidden rounded-2xl border border-line bg-white">
              <Picture src={g.image} alt={g.imageAlt} label={g.imageAlt} />
              <div className="flex flex-col gap-2.5 p-6">
                <p className="text-[13px] text-muted">{g.tag}</p>
                <h3 className="font-display text-xl font-bold leading-snug">
                  <Link href={g.href} className="text-ink no-underline hover:text-accent">{g.title}</Link>
                </h3>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
