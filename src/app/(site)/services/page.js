import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import FaqList from "@/components/ui/FaqList";
import CategoryCard from "@/components/services/CategoryCard";
import Clients from "@/components/sections/home/Clients";
import QuoteCta from "@/components/sections/shared/QuoteCta";
import { pageMetadata } from "@/seo/metadata";
import { graph, organizationSchema, websiteSchema, webPageSchema, breadcrumbSchema, faqSchema } from "@/seo/schema";
import { serviceCategories, servicesFaqs, totalServices } from "@/data/serviceCategories";
import { site, telHref } from "@/data/site";

const title = "Event Staffing Services in Mumbai | Deploymo";
const description =
  "Hire event hostesses, brand promoters, exhibition staff, volunteers, bouncers and temporary manpower in Mumbai, Navi Mumbai and Thane. 70+ types of staff, one agency.";

export const metadata = pageMetadata({ title, description, path: "/services" });

// Tells Google the 7 categories are the items on this page
function categoryListSchema() {
  return {
    "@type": "ItemList",
    "@id": `${site.url}/services#categories`,
    name: "Event staffing service categories",
    itemListElement: serviceCategories.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.title,
      url: `${site.url}${c.href}`,
    })),
  };
}

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          websiteSchema(),
          webPageSchema({ path: "/services", name: title, description }),
          categoryListSchema(),
          breadcrumbSchema([["Home", "/"], ["Services", "/services"]]),
          faqSchema(servicesFaqs),
        )}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />

      <section aria-labelledby="services-title" className="bg-ink text-white">
        <Container className="flex flex-col gap-6 pb-14 pt-10 sm:pb-16 sm:pt-14">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-pale">Our services</p>
          <h1
            id="services-title"
            className="max-w-[900px] font-display text-[clamp(36px,5.5vw,58px)] font-bold leading-[1.05] tracking-[-0.02em]"
          >
            Event staffing services in Mumbai
          </h1>
          <p className="max-w-[720px] text-[19px] leading-relaxed text-muted-light">
            {totalServices} types of event staff, from hostesses at a product launch to 270+ volunteers at a marathon.
            Pick the kind of staff you need, or tell us about your event and we&apos;ll put the team together.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <ButtonLink href="#quote" size="lg">Get a quote</ButtonLink>
            <ButtonLink href={telHref} variant="ghost" size="lg">Call {site.phoneDisplay}</ButtonLink>
          </div>
        </Container>
      </section>

      <Section tone="grey" aria-labelledby="categories-title">
        <Container className="flex flex-col gap-10">
          <SectionHeading id="categories-title" eyebrow={`7 categories · ${totalServices} services`} title="Choose the staff you need">
            <p className="text-base leading-relaxed text-muted">
              Each category covers several roles. Open one to see every service, or jump straight to a popular role.
            </p>
          </SectionHeading>

          {/* 1 column on phones, 2 on tablets, 3 on laptops, 4 on wide screens */}
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {serviceCategories.map((c) => (
              <li key={c.slug}>
                <CategoryCard category={c} />
              </li>
            ))}

            {/* 8th tile: keeps the grid even and catches anything not listed */}
            <li>
              <div className="flex h-full flex-col justify-center gap-3 rounded-2xl border border-dashed border-accent-line bg-accent-bg p-6">
                <h2 className="font-display text-[21px] font-bold leading-snug text-ink">Need a different role?</h2>
                <p className="text-[15px] leading-relaxed text-muted">
                  If it&apos;s temporary and on the ground, we can probably staff it. Tell us what you need.
                </p>
                <a href="#quote" className="font-semibold text-accent no-underline hover:text-accent-dark">
                  Ask for a quote →
                </a>
              </div>
            </li>
          </ul>
        </Container>
      </Section>

      <Clients />

      <Section aria-labelledby="services-faq-title">
        <Container narrow className="flex flex-col gap-8">
          <SectionHeading id="services-faq-title" eyebrow="FAQ" title="Questions about our services" />
          <FaqList items={servicesFaqs} />
        </Container>
      </Section>

      <QuoteCta eyebrow="Hire event staff" title="Tell us about your event" />
    </>
  );
}
