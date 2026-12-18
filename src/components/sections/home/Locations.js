import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { locations, audiences } from "@/data/locations";

function AreaList({ areas, dark }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {areas.map((a) => (
        <li
          key={a.name}
          className={cn(
            "inline-block rounded-lg border px-3 py-2 text-sm",
            dark
              ? "border-line-dark text-accent-pale"
              : "border-[#d1d5db] text-ink",
          )}
        >
          {a.name}
        </li>
      ))}
    </ul>
  );
}

function LocationCard({ title, href, areas, dark = false, className }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3.5 rounded-[20px] p-8",
        dark ? "bg-ink text-white" : "bg-grey text-ink",
        className,
      )}
    >
      <h3 className="font-display text-2xl font-bold">
        <Link
          href={href}
          className={cn(
            "no-underline",
            dark
              ? "text-white hover:text-accent-pale"
              : "text-ink hover:text-accent",
          )}
        >
          {title} →
        </Link>
      </h3>
      <AreaList areas={areas} dark={dark} />
    </div>
  );
}

export default function Locations() {
  const { mumbai, naviMumbai, thane } = locations;
  return (
    <Section id="locations" aria-labelledby="locations-title">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          id="locations-title"
          eyebrow="Locations"
          title="Event staff across Mumbai, Navi Mumbai & Thane"
        >
          <p className="text-base leading-relaxed text-muted">
            Our staff live across the MMR, so we deploy from the pool nearest
            your venue. That&apos;s how we have urgent staff ready in 30
            minutes.
          </p>
        </SectionHeading>

        <div className="flex flex-wrap gap-5">
          <LocationCard
            title="Event staffing in Mumbai"
            href="/locations#mumbai"
            areas={mumbai.areas}
            dark
            className="flex-[2_1_460px]"
          />
          <LocationCard
            title="Event staffing in Navi Mumbai"
            href="/locations#navi-mumbai"
            areas={naviMumbai.areas}
            className="flex-[1_1_260px]"
          />
          <LocationCard
            title="Event staffing in Thane"
            href="/locations#thane"
            areas={thane.areas}
            className="flex-[1_1_260px]"
          />
        </div>

        <div className="flex flex-col gap-3.5">
          <h3 className="font-display text-xl font-bold">Who we work with</h3>
          <ul className="flex flex-wrap gap-2">
            {audiences.map((a) => (
              <li
                key={a}
                className="rounded-full border border-[#d1d5db] px-4 py-2.5 text-[15px] font-medium"
              >
                {a}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
