import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import FaqList from "@/components/ui/FaqList";
import CategoryCard from "@/components/services/CategoryCard";
import ServiceSection from "@/components/services/ServiceSection";
import Clients from "@/components/sections/home/Clients";
import QuoteCta from "@/components/sections/shared/QuoteCta";
import { pageMetadata } from "@/seo/metadata";
import { graph, organizationSchema, websiteSchema, webPageSchema, breadcrumbSchema, faqSchema } from "@/seo/schema";
import { serviceCategories, popularServices } from "@/data/serviceCategories";
import { categoryPages } from "@/data/categoryPages";
import { projects } from "@/data/projects";
import { withMedia } from "@/lib/projectMedia";
import { site, waHref } from "@/data/site";

// Only categories with content in categoryPages.js are built.
// The others return 404 until their content is added.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(categoryPages).map((slug) => ({ slug }));
}

function load(slug) {
  const category = serviceCategories.find((c) => c.slug === slug);
  const page = categoryPages[slug];
  return category && page ? { category, page } : null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = load(slug);
  if (!data) return {};
  return pageMetadata({
    title: data.page.seoTitle,
    description: data.page.seoDescription,
    path: data.category.href,
  });
}

// Why Deploymo: the same promises shown on the homepage
const promises = [
  { title: "Groomed and briefed", text: "Every team gets a Google Meet briefing on your brand and the event before deployment." },
  { title: "Urgent staff in 30 minutes", text: "Last-minute no-show or extra rush? We can have staff on the way within 30 minutes." },
  { title: "Our own direct network", text: "Staff come from our own network across Mumbai, Navi Mumbai and Thane, not sub-agencies." },
  { title: "One vendor for every role", text: "Hostesses, promoters, anchors and bouncers from one team, one contact and one invoice." },
];

function serviceSchema(category, page) {
  const url = `${site.url}${category.href}`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: page.h1,
    serviceType: category.title,
    description: page.seoDescription,
    url,
    provider: { "@id": `${site.url}/#business` },
    areaServed: site.areaServed.map((name) => ({ "@type": "City", name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: category.title,
      itemListElement: category.services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: page.services[s.id]?.h2 || s.name,
          description: page.services[s.id]?.text,
          url: `${url}#${s.id}`,
        },
      })),
    },
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const data = load(slug);
  if (!data) notFound();
  const { category, page } = data;

  // Popular services with written content get a full section on the page
  const featured = popularServices(category).filter((s) => page.services[s.id]);
  const featuredIds = new Set(featured.map((s) => s.id));
  const caseStudies = withMedia(projects.filter((p) => page.projects?.includes(p.slug)));
  const others = serviceCategories.filter((c) => c.slug !== slug);

  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          websiteSchema(),
          webPageSchema({ path: category.href, name: page.seoTitle, description: page.seoDescription }),
          serviceSchema(category, page),
          breadcrumbSchema([["Home", "/"], ["Services", "/services"], [category.title, category.href]]),
          faqSchema(page.faqs),
        )}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: category.title }]} />

      {/* Hero (with an optional background photo, same style as the other pages) */}
      <section aria-labelledby="category-title" className="relative isolate overflow-hidden bg-ink text-white">
        {page.heroImage && (
          <>
            <Image src={page.heroImage} alt="" fill priority sizes="100vw" quality={70} className="-z-20 object-cover object-[70%_center]" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40 max-md:bg-ink/80" />
          </>
        )}
        <Container className="flex flex-col gap-6 pb-12 pt-10 sm:pb-16 sm:pt-14">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-pale">{page.eyebrow}</p>
          <h1 id="category-title" className="max-w-[920px] font-display text-[clamp(34px,5.5vw,58px)] font-bold leading-[1.05] tracking-[-0.02em]">
            {page.h1}
          </h1>
          <p className="max-w-[740px] text-[18px] leading-relaxed text-muted-light sm:text-[19px]">{page.intro}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <ButtonLink href="#quote" size="lg">Get a quote</ButtonLink>
            <ButtonLink href={waHref(`Hi Deploymo, I need ${category.title.toLowerCase()}.`)} variant="ghost" size="lg">
              <Icon name="whatsapp" size={18} /> WhatsApp us
            </ButtonLink>
          </div>

          {/* Jump links to each service on this page */}
          <nav aria-label={`${category.title} services`} className="pt-4">
            <p className="mb-3 text-sm text-muted-lighter">Jump to a service:</p>
            <ul className="flex flex-wrap gap-2">
              {featured.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="inline-flex min-h-10 items-center rounded-full border border-[#3a4352] px-4 text-[15px] font-medium text-white no-underline hover:border-accent-soft hover:text-accent-pale"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#all-services"
                  className="inline-flex min-h-10 items-center rounded-full bg-white px-4 text-[15px] font-semibold text-ink no-underline hover:bg-accent-pale"
                >
                  All {category.services.length} services ↓
                </a>
              </li>
            </ul>
          </nav>
        </Container>
      </section>

      {/* One section per service */}
      <Section aria-label={`${category.title} services`}>
        <Container>
          {featured.map((s, i) => (
            <ServiceSection key={s.id} id={s.id} reverse={i % 2 === 1} {...page.services[s.id]} />
          ))}
        </Container>
      </Section>

      {/* Every service in this category. Services without a full section above
          get their anchor (#id) here, so menu and card links always land. */}
      <Section tone="grey" aria-labelledby="all-services-title" id="all-services" className="scroll-mt-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            id="all-services-title"
            eyebrow={`${category.services.length} services`}
            title={`All ${category.title.toLowerCase()} services`}
          >
            <p className="text-base leading-relaxed text-muted">
              Need a mix of roles? Book them together and get one team, one contact and one invoice.
            </p>
          </SectionHeading>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {category.services.map((s) => {
              const hasSection = featuredIds.has(s.id);
              return (
                <li
                  key={s.id}
                  id={hasSection ? undefined : s.id}
                  className="flex scroll-mt-28 flex-col gap-2 rounded-2xl border border-line bg-white p-5 target:border-accent target:ring-2 target:ring-accent-line"
                >
                  <h3 className="font-display text-[17px] font-bold leading-snug text-ink">{s.name}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{s.text}</p>
                  <a
                    href={hasSection ? `#${s.id}` : "#quote"}
                    className="mt-auto pt-1 text-sm font-semibold text-accent no-underline hover:text-accent-dark"
                  >
                    {hasSection ? "Read more ↑" : "Get a quote →"}
                  </a>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      {/* Proof: real projects from Our Work */}
      {caseStudies.length > 0 && (
        <Section aria-labelledby="proof-title">
          <Container className="flex flex-col gap-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading id="proof-title" eyebrow="Our work" title={`Recent ${category.title.toLowerCase()} projects`} />
              <ButtonLink href="/our-work" variant="dark">See all projects →</ButtonLink>
            </div>
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {caseStudies.map((p) => {
                const cover = p.media.find((m) => m.type === "image");
                return (
                  <li key={p.slug}>
                    <Link href="/our-work" className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white text-ink no-underline transition-shadow hover:shadow-[0_12px_32px_rgba(11,15,25,0.08)]">
                      <div className="relative aspect-video bg-ink">
                        {cover && (
                          <Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 768px) 100vw, 400px" quality={70} className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                        )}
                        {p.stat && (
                          <span className="absolute bottom-3 left-3 rounded-lg bg-ink/85 px-3 py-1.5 text-sm text-white backdrop-blur-sm">
                            <strong className="font-display text-accent-soft">{p.stat.value}</strong> {p.stat.label}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col gap-2 p-6">
                        <p className="text-[13px] font-semibold text-accent">{p.brand}</p>
                        <h3 className="font-display text-xl font-bold leading-snug group-hover:text-accent">{p.title}</h3>
                        <p className="text-[15px] leading-relaxed text-muted">{p.summary}</p>
                        <p className="mt-auto pt-2 text-[13px] text-muted">{p.location} · {p.date}</p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </Section>
      )}

      {/* Why Deploymo */}
      <Section tone="grey" aria-labelledby="why-title">
        <Container className="flex flex-col gap-10">
          <SectionHeading id="why-title" eyebrow="Why Deploymo" title={`Why brands book ${category.title.toLowerCase()} from us`} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p) => (
              <li key={p.title} className="flex flex-col gap-2 rounded-2xl border border-line bg-white p-6">
                <h3 className="font-display text-lg font-bold text-ink">{p.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Clients />

      <Section aria-labelledby="category-faq-title">
        <Container narrow className="flex flex-col gap-8">
          <SectionHeading id="category-faq-title" eyebrow="FAQ" title={`${category.title}: common questions`} />
          <FaqList items={page.faqs} />
        </Container>
      </Section>

      {/* Internal links to the other categories */}
      <Section tone="grey" aria-labelledby="other-categories-title">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="other-categories-title" eyebrow="More services" title="Other event staff we provide" />
            <ButtonLink href="/services" variant="dark">All services →</ButtonLink>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((c) => (
              <li key={c.slug}>
                <CategoryCard category={c} headingLevel="h3" compact />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <QuoteCta eyebrow={`Hire ${category.title.toLowerCase()}`} title={`Need ${category.title.toLowerCase()} in Mumbai?`} />
    </>
  );
}
