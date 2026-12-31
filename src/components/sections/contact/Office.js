import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import ButtonLink from "@/components/ui/Button";
import { site, telHref } from "@/data/site";

function mapSrc() {
  if (site.mapEmbedUrl) return site.mapEmbedUrl;
  if (site.geo) {
    const { latitude, longitude } = site.geo;
    return `https://www.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`;
  }
  const a = site.address;
  if (!a.streetAddress) return null;
  const q = [
    site.name,
    a.streetAddress,
    a.addressLocality,
    a.addressRegion,
    a.postalCode,
  ]
    .filter(Boolean)
    .join(", ");
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
}

export default function Office() {
  const a = site.address;
  const r = site.registeredOffice;
  const map = mapSrc();
  const details = [
    [
      "Phone",
      <a key="p" href={telHref} className="text-accent hover:text-accent-dark">
        {site.phoneDisplay}
      </a>,
    ],
    [
      "Email",
      <a
        key="e"
        href={`mailto:${site.email}`}
        className="text-accent hover:text-accent-dark"
      >
        {site.email}
      </a>,
    ],
    [
      "Hours",
      site.openingHours ? site.openingHours.join(", ") : "[Opening hours]",
    ],
  ];

  return (
    <Section aria-labelledby="office-title">
      <Container className="flex flex-wrap items-stretch gap-12">
        <div className="flex flex-[1_1_360px] flex-col items-start gap-[18px]">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent">
            Our offices
          </p>
          <h2
            id="office-title"
            className="font-display text-[clamp(30px,4vw,44px)] font-bold leading-[1.1]"
          >
            Deploymo, Mumbai
          </h2>

          {/* NAP: must match the Google Business Profile exactly */}
          <div className="flex flex-col gap-1">
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">
              Operational office
            </p>
            <address className="text-[17px] not-italic leading-[1.7]">
              <strong>{site.name}</strong>
              <br />
              {a.streetAddress ?? "[Office no., Building, Street]"}
              <br />
              {a.addressLocality}, {a.addressRegion}{" "}
              {a.postalCode ?? "[400xxx]"}
              <br />
              India
            </address>
          </div>

          {r && (
            <div className="flex flex-col gap-1">
              <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">
                Registered office
              </p>
              <address className="text-[17px] not-italic leading-[1.7]">
                {r.streetAddress}
                <br />
                {r.addressLocality}, {r.addressRegion} {r.postalCode}
                <br />
                India
              </address>
            </div>
          )}

          <dl className="flex w-full flex-col gap-3">
            {details.map(([label, value]) => (
              <div key={label} className="flex gap-4 border-b border-line pb-3">
                <dt className="w-[90px] shrink-0 font-semibold text-muted">
                  {label}
                </dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {site.googleMapsUrl && (
            <ButtonLink href={site.googleMapsUrl} variant="dark" rel="noopener">
              Get directions on Google Maps
            </ButtonLink>
          )}
        </div>

        <div className="min-h-[360px] flex-[2_1_480px] overflow-hidden rounded-2xl border border-line">
          {map ? (
            <iframe
              src={map}
              title={`Map showing the ${site.name} office in Mumbai`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block size-full min-h-[360px] border-0"
            />
          ) : (
            <div className="flex size-full min-h-[360px] items-center justify-center bg-line p-4 text-center text-[13px] text-muted">
              Google Map appears here once the office address is added in
              src/data/site.js
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
