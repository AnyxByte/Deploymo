import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import FaqList from "@/components/ui/FaqList";
import Clients from "@/components/sections/home/Clients";
import AboutHero from "@/components/sections/about/AboutHero";
import Story from "@/components/sections/about/Story";
import Values from "@/components/sections/about/Values";
import Milestones from "@/components/sections/about/Milestones";
import Coverage from "@/components/sections/about/Coverage";
import AboutCta from "@/components/sections/about/AboutCta";
import { pageMetadata } from "@/seo/metadata";
import {
  graph,
  organizationSchema,
  localBusinessSchema,
  websiteSchema,
  aboutPageSchema,
  breadcrumbSchema,
  faqSchema,
} from "@/seo/schema";
import { aboutFaqs } from "@/data/faqs";

// Primary keyword: "about deploymo" / "event staffing company mumbai"
const title = "About Deploymo | Event Staffing Company in Mumbai";
const description =
  "Deploymo is a Mumbai event staffing agency with 8+ years' experience: 500+ staff in a day, urgent staff in 30 minutes, trusted by HDFC Bank, TCS and Zomato.";

export const metadata = pageMetadata({ title, description, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          localBusinessSchema(),
          websiteSchema(),
          aboutPageSchema({ name: title, description }),
          breadcrumbSchema([
            ["Home", "/"],
            ["About", "/about"],
          ]),
          faqSchema(aboutFaqs),
        )}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <AboutHero />
      <Story />
      <Clients />
      <Values />
      <Milestones />
      <Coverage />
      <Section tone="grey" aria-labelledby="about-faq-title">
        <Container narrow className="flex flex-col gap-8">
          <h2
            id="about-faq-title"
            className="text-center font-display text-[clamp(30px,4vw,44px)] font-bold leading-[1.1]"
          >
            About Deploymo: common questions
          </h2>
          <FaqList items={aboutFaqs} onGrey />
        </Container>
      </Section>
      <AboutCta />
    </>
  );
}
