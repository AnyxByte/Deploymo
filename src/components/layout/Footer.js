import Link from "next/link";
import Container from "@/components/ui/Container";
import { site, telHref } from "@/data/site";
import { serviceCategories } from "@/data/serviceCategories";
import { locations } from "@/data/locations";
import { companyLinks, legalLinks } from "@/data/navigation";

const link = "text-muted-lighter no-underline hover:text-white";

function FooterColumn({ title, links }) {
  return (
    <nav aria-label={title} className="flex-[1_1_170px]">
      <p className="mb-3 font-semibold text-white">{title}</p>
      <ul className="flex flex-col gap-[9px]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={link}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const a = site.address;
  const { mumbai, naviMumbai, thane } = locations;
  const locationLinks = [
    { label: "Event staff in Mumbai", href: mumbai.href },
    { label: "Event staff in Navi Mumbai", href: naviMumbai.href },
    { label: "Event staff in Thane", href: thane.href },
    ...[...mumbai.areas.slice(0, 2), naviMumbai.areas[0]].map((ar) => ({
      label: `Event staff in ${ar.name}`,
      href: ar.href,
    })),
  ];

  return (
    <footer className="bg-ink text-sm text-muted-lighter">
      <Container className="flex flex-wrap gap-10 pb-8 pt-14">
        <div className="flex flex-[2_1_280px] flex-col gap-3 leading-[1.7]">
          <p className="font-display text-[22px] font-bold tracking-[0.04em] text-white">
            DEPLOYMO
          </p>
          <p>
            Event staffing and promotional manpower agency in Mumbai, Navi
            Mumbai and Thane.
          </p>
          {/* NAP: must match the Google Business Profile exactly */}
          <address className="not-italic">
            <strong className="text-white">{site.name}</strong>
            <br />
            {a.streetAddress ?? "[Office no., Building, Street]"}
            <br />
            {a.addressLocality}, {a.addressRegion} {a.postalCode ?? "[400xxx]"}
            <br />
            <a
              href={telHref}
              className="text-accent-pale no-underline hover:text-white"
            >
              {site.phoneDisplay}
            </a>
            {" · "}
            <a
              href={`mailto:${site.email}`}
              className="text-accent-pale no-underline hover:text-white"
            >
              {site.email}
            </a>
          </address>
          {site.googleMapsUrl && (
            <a href={site.googleMapsUrl} rel="noopener" className={link}>
              View on Google Maps
            </a>
          )}
        </div>

        <FooterColumn
          title="Services"
          links={serviceCategories.map((c) => ({
            label: c.title,
            href: c.href,
          }))}
        />
        <FooterColumn title="Locations" links={locationLinks} />
        <FooterColumn title="Company" links={companyLinks} />
      </Container>

      <Container className="flex flex-wrap justify-between gap-3 border-t border-ink-3 pb-8 pt-5">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <p>
          {legalLinks.map((l) => (
            <span key={l.href}>
              <Link href={l.href} className={link}>
                {l.label}
              </Link>
              {" · "}
            </span>
          ))}
          <a href="/sitemap.xml" className={link}>
            Sitemap
          </a>
        </p>
      </Container>
    </footer>
  );
}
