import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import { locations } from "@/data/locations";
import { site } from "@/data/site";

export default function Coverage() {
  const a = site.address;
  const cities = Object.values(locations);
  return (
    <Section aria-labelledby="coverage-title">
      <Container className="flex flex-wrap gap-12">
        <div className="flex flex-[2_1_520px] flex-col gap-6">
          <SectionHeading id="coverage-title" eyebrow="Where we work" title="Event staff across Mumbai, Navi Mumbai and Thane">
            <p className="text-base leading-relaxed text-muted">
              Our staff live across the MMR, from the western suburbs to Navi Mumbai and Thane, so there&apos;s always a
              team close to your venue.
            </p>
          </SectionHeading>
          <ul className="flex flex-wrap gap-2">
            {cities.flatMap((c) => c.areas).map((ar) => (
              <li key={ar.href}>
                <Link
                  href={ar.href}
                  aria-label={`Event staff in ${ar.name}`}
                  className="inline-block rounded-lg border border-[#d1d5db] px-3 py-2 text-sm text-ink no-underline hover:text-accent"
                >
                  {ar.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-[1_1_320px] flex-col items-start gap-4 rounded-[20px] bg-grey p-8">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-muted">Our office</p>
          {/* NAP: must match the Google Business Profile exactly */}
          <address className="text-[17px] not-italic leading-[1.7]">
            <strong>{site.name}</strong>
            <br />
            {a.streetAddress ?? "[Office no., Building, Street]"}
            <br />
            {a.addressLocality}, {a.addressRegion} {a.postalCode ?? "[400xxx]"}
          </address>
          <ButtonLink href="/contact" variant="dark">Contact Deploymo</ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
