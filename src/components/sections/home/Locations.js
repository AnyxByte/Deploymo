import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { locations, audiences } from "@/data/locations";

function AreaLinks({ areas, dark }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {areas.map((a) => (
        <li key={a.href}>
          {/* aria-label adds the local keyword for each area page */}
          <Link
            href={a.href}
            aria-label={`Event staff in ${a.name}`}
            className={cn(
              "inline-block rounded-lg border px-3 py-2 text-sm no-underline",
              dark
                ? "border-line-dark text-accent-pale hover:text-white"
                : "border-[#d1d5db] text-ink hover:text-accent",
            )}
          >
            {a.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function LocationCard({ city, title, dark = false, className }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3.5 rounded-[20px] p-8",
        dark ? "bg-ink" : "bg-grey",
        className,
      )}
    >
      <h3 className="font-display text-2xl font-bold">
        <Link
          href={city.href}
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
      <AreaLinks areas={city.areas} dark={dark} />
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
            city={mumbai}
            title="Event staffing in Mumbai"
            dark
            className="flex-[2_1_460px]"
          />
          <LocationCard
            city={naviMumbai}
            title="Event staffing in Navi Mumbai"
            className="flex-[1_1_260px]"
          />
          <LocationCard
            city={thane}
            title="Event staffing in Thane"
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
