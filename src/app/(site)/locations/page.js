import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import FaqList from "@/components/ui/FaqList";
import QuoteCta from "@/components/sections/shared/QuoteCta";
import { pageMetadata } from "@/seo/metadata";
import { graph, webPageSchema, breadcrumbSchema, faqSchema } from "@/seo/schema";
import { cityPages, locationFaqs } from "@/data/locationsPage";
import { serviceCategories } from "@/data/serviceCategories";
import { projects } from "@/data/projects";
import { withMedia } from "@/lib/projectMedia";
import { site, waHref } from "@/data/site";

const title = "Event Staff in Mumbai, Navi Mumbai & Thane | Deploymo";
const description =
  "Event staff across Mumbai, Navi Mumbai and Thane: hostesses, promoters, expo staff and crew for BKC, Andheri, Vashi and Thane West. Office in Andheri West.";

export const metadata = pageMetadata({ title, description, path: "/locations" });

// Tells Google which cities and areas this business serves
function areaServiceSchema() {
  const url = `${site.url}/locations`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: "Event staffing in Mumbai, Navi Mumbai and Thane",
    serviceType: "Event staffing",
    url,
    provider: { "@id": `${site.url}/#business` },
    areaServed: cityPages.map((c) => ({
      "@type": "City",
      name: c.city,
      url: `${url}#${c.id}`,
      containsPlace: c.areas.map((name) => ({ "@type": "Place", name: `${name}, ${c.city}` })),
    })),
  };
}

function ProjectCard({ p }) {
  const cover = p.media?.find((m) => m.type === "image");
  return (
    <Link
      href="/our-work"
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white text-ink no-underline transition-shadow hover:shadow-[0_12px_32px_rgba(11,15,25,0.08)]"
    >
      <div className="relative aspect-video bg-ink">
        {cover && (
          <Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 768px) 100vw, 360px" quality={70} className="object-cover" />
        )}
        {p.stat && (
          <span className="absolute bottom-3 left-3 rounded-lg bg-ink/85 px-3 py-1.5 text-sm text-white backdrop-blur-sm">
            <strong className="font-display text-accent-soft">{p.stat.value}</strong> {p.stat.label}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <p className="text-[13px] font-semibold text-accent">{p.brand}</p>
        <h4 className="font-display text-[17px] font-bold leading-snug group-hover:text-accent">{p.title}</h4>
        <p className="mt-auto pt-1 text-[13px] text-muted">{p.location}</p>
      </div>
    </Link>
  );
}

function CitySection({ c, index, projectsBySlug }) {
  const cityProjects = c.projects.map((s) => projectsBySlug[s]).filter(Boolean);
  const services = c.popular.map((slug) => serviceCategories.find((s) => s.slug === slug)).filter(Boolean);
  return (
    <Section id={c.id} tone={index % 2 ? "grey" : undefined} aria-labelledby={`${c.id}-title`} className="scroll-mt-20">
      <Container className="flex flex-col gap-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14">
          <div className="flex flex-col gap-5">
            <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.1em] text-accent">
              <Icon name="pin" size={16} /> {c.city}
            </p>
            <h2 id={`${c.id}-title`} className="font-display text-[clamp(28px,3.6vw,40px)] font-bold leading-tight text-ink">
              {c.h2}
            </h2>
            <p className="text-[17px] leading-relaxed text-[#374151]">{c.intro}</p>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Areas we cover in {c.city}</h3>
              <ul className="flex flex-wrap gap-2">
                {c.areas.map((a) => (
                  <li key={a} className="rounded-lg border border-[#d1d5db] bg-white px-3 py-2 text-sm text-ink">
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href="#quote">Get staff in {c.city}</ButtonLink>
              <ButtonLink href={waHref(`Hi Deploymo, I need event staff in ${c.city}.`)} variant="dark">
                <Icon name="whatsapp" size={18} /> WhatsApp
              </ButtonLink>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="rounded-2xl border border-line bg-white p-6">
              <h3 className="mb-3 font-display text-lg font-bold text-ink">Venues we staff in {c.city}</h3>
              <ul className="flex flex-col gap-2.5">
                {c.venues.map((v) => (
                  <li key={v} className="flex gap-2.5 text-[15px] leading-snug text-[#374151]">
                    <Icon name="pin" size={18} className="mt-0.5 shrink-0 text-accent" />
                    {v}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <h3 className="mb-3 font-display text-lg font-bold text-ink">Most booked in {c.city}</h3>
              <ul className="flex flex-col gap-1.5">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={s.href} className="font-medium text-ink underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent">
                      {s.title} in {c.city}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {cityProjects.length > 0 && (
          <div className="flex flex-col gap-4">
            <h3 className="font-display text-xl font-bold text-ink">Recent work in {c.city}</h3>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {cityProjects.map((p) => (
                <li key={p.slug}>
                  <ProjectCard p={p} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </Section>
  );
}

export default function LocationsPage() {
  const projectsBySlug = Object.fromEntries(withMedia(projects).map((p) => [p.slug, p]));
  const a = site.address;

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/locations", name: title, description }),
          areaServiceSchema(),
          breadcrumbSchema([["Home", "/"], ["Locations", "/locations"]]),
          faqSchema(locationFaqs),
        )}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Locations" }]} />

      <section aria-labelledby="locations-title" className="bg-ink text-white">
        <Container className="flex flex-col gap-6 pb-12 pt-10 sm:pb-16 sm:pt-14">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-pale">Locations</p>
          <h1 id="locations-title" className="max-w-[940px] font-display text-[clamp(34px,5.5vw,58px)] font-bold leading-[1.05] tracking-[-0.02em]">
            Event staffing in Mumbai, Navi Mumbai and Thane
          </h1>
          <p className="max-w-[740px] text-[18px] leading-relaxed text-muted-light sm:text-[19px]">
            Our staff live across the MMR, so every event gets a team from the pool nearest the venue. One agency for
            hostesses, promoters, expo staff, crew and security, wherever your event is.
          </p>
          <nav aria-label="Cities" className="pt-2">
            <ul className="flex flex-wrap gap-2">
              {cityPages.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#3a4352] px-5 text-[16px] font-semibold text-white no-underline hover:border-accent-soft hover:text-accent-pale"
                  >
                    <Icon name="pin" size={16} /> {c.city}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {/* NAP strip: must match the Google Business Profile exactly */}
      <div className="border-b border-line bg-accent-bg">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-5">
          <address className="flex items-start gap-3 text-[15px] not-italic leading-relaxed text-ink">
            <Icon name="pin" size={20} className="mt-0.5 shrink-0 text-accent" />
            <span>
              <strong>{site.name} office:</strong> {a.streetAddress}, {a.addressLocality} {a.postalCode}
            </span>
          </address>
          {site.googleMapsUrl && (
            <a href={site.googleMapsUrl} rel="noopener" className="font-semibold text-accent no-underline hover:text-accent-dark">
              Get directions →
            </a>
          )}
        </Container>
      </div>

      {cityPages.map((c, i) => (
        <CitySection key={c.id} c={c} index={i} projectsBySlug={projectsBySlug} />
      ))}

      {/* All services, available in every city */}
      <Section tone={cityPages.length % 2 ? "grey" : undefined} aria-labelledby="loc-services-title">
        <Container className="flex flex-col gap-8">
          <SectionHeading id="loc-services-title" eyebrow="Services" title="Every service, in every city">
            <p className="text-base leading-relaxed text-muted">
              All 7 service categories are available across Mumbai, Navi Mumbai and Thane.
            </p>
          </SectionHeading>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {serviceCategories.map((s) => (
              <li key={s.slug}>
                <Link
                  href={s.href}
                  className="flex h-full items-center justify-between gap-3 rounded-xl border border-line bg-white px-5 py-4 font-semibold text-ink no-underline hover:border-accent hover:text-accent"
                >
                  {s.title} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section aria-labelledby="loc-faq-title">
        <Container narrow className="flex flex-col gap-8">
          <SectionHeading id="loc-faq-title" eyebrow="FAQ" title="Questions about our locations" />
          <FaqList items={locationFaqs} />
        </Container>
      </Section>

      <QuoteCta eyebrow="Hire event staff" title="Tell us where your event is" />
    </>
  );
}
