import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import FaqBrowser from "@/components/faq/FaqBrowser";
import QuoteCta from "@/components/sections/shared/QuoteCta";
import { pageMetadata } from "@/seo/metadata";
import { graph, organizationSchema, websiteSchema, webPageSchema, breadcrumbSchema, faqSchema } from "@/seo/schema";
import { faqGroups, allFaqs } from "@/data/faqPage";
import { serviceCategories } from "@/data/serviceCategories";
import { site, telHref, waHref } from "@/data/site";

const title = "Event Staffing FAQs | Rates, Booking & Staff | Deploymo";
const description =
  "Answers about hiring event staff in Mumbai with Deploymo: booking and quotes, rates and GST, urgent staff, dress code, areas covered and working as event staff.";

export const metadata = pageMetadata({ title, description, path: "/faq" });

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          websiteSchema(),
          webPageSchema({ path: "/faq", name: title, description }),
          breadcrumbSchema([["Home", "/"], ["FAQ", "/faq"]]),
          faqSchema(allFaqs),
        )}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />

      <section aria-labelledby="faq-title" className="bg-ink text-white">
        <Container className="flex flex-col gap-5 pb-12 pt-10 sm:pb-16 sm:pt-14">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-pale">FAQ</p>
          <h1 id="faq-title" className="max-w-[860px] font-display text-[clamp(36px,5.5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em]">
            Questions about hiring event staff
          </h1>
          <p className="max-w-[720px] text-[19px] leading-relaxed text-muted-light">
            Booking, rates, our staff and the areas we cover. Can&apos;t find your answer? Call or WhatsApp us and
            we&apos;ll answer it.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <ButtonLink href={telHref} size="lg">Call {site.phoneDisplay}</ButtonLink>
            <ButtonLink href={waHref("Hi Deploymo, I have a question.")} variant="ghost" size="lg">
              <Icon name="whatsapp" size={18} /> WhatsApp us
            </ButtonLink>
          </div>
        </Container>
      </section>

      <Section aria-label="Frequently asked questions">
        <Container>
          <FaqBrowser groups={faqGroups} />
        </Container>
      </Section>

      {/* Service-specific questions live on each category page */}
      <Section tone="grey" aria-labelledby="service-faq-title">
        <Container className="flex flex-col gap-8">
          <SectionHeading id="service-faq-title" eyebrow="By service" title="Questions about a specific service?">
            <p className="text-base leading-relaxed text-muted">
              Each service page answers its own questions, including rates, dress code and how many staff you need.
            </p>
          </SectionHeading>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {serviceCategories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`${c.href}#category-faq-title`}
                  className="flex h-full items-center justify-between gap-3 rounded-xl border border-line bg-white px-5 py-4 font-semibold text-ink no-underline hover:border-accent hover:text-accent"
                >
                  {c.title} FAQs <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted">
            Cancellation, payment and liability terms are in our{" "}
            <Link href="/terms" className="font-semibold text-accent underline">Terms of Service</Link>.
          </p>
        </Container>
      </Section>

      <QuoteCta eyebrow="Still have a question?" title="Tell us about your event" />
    </>
  );
}
