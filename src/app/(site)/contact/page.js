import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import FaqList from "@/components/ui/FaqList";
import ContactHero from "@/components/sections/contact/ContactHero";
import ContactUrgent from "@/components/sections/contact/ContactUrgent";
import Office from "@/components/sections/contact/Office";
import { pageMetadata } from "@/seo/metadata";
import { graph, organizationSchema, localBusinessSchema, websiteSchema, breadcrumbSchema, contactPageSchema, faqSchema } from "@/seo/schema";
import { contactFaqs } from "@/data/faqs";

// Primary keyword: "contact event staffing agency mumbai"
const title = "Contact Deploymo | Hire Event Staff in Mumbai";
const description =
  "Call, WhatsApp or email Deploymo to hire promoters, hostesses, anchors and event staff in Mumbai, Navi Mumbai and Thane. Urgent staff in 30 minutes.";

export const metadata = pageMetadata({ title, description, path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          localBusinessSchema(),
          websiteSchema(),
          contactPageSchema({ name: title, description }),
          breadcrumbSchema([["Home", "/"], ["Contact", "/contact"]]),
          faqSchema(contactFaqs),
        )}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <ContactHero />
      <ContactUrgent />
      <Office />
      <Section tone="grey" aria-labelledby="faq-title">
        <Container narrow className="flex flex-col gap-8">
          <h2 id="faq-title" className="text-center font-display text-[clamp(30px,4vw,44px)] font-bold leading-[1.1]">
            Questions before you get in touch
          </h2>
          <FaqList items={contactFaqs} onGrey />
        </Container>
      </Section>
    </>
  );
}
