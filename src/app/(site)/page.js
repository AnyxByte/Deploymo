import JsonLd from "@/components/seo/JsonLd";
import Hero from "@/components/sections/home/Hero";
import Clients from "@/components/sections/home/Clients";
import Why from "@/components/sections/home/Why";
import Urgent from "@/components/sections/home/Urgent";
import Services from "@/components/sections/home/Services";
import Process from "@/components/sections/home/Process";
import OurWorkPreview from "@/components/sections/home/OurWorkPreview";
import Locations from "@/components/sections/home/Locations";
import About from "@/components/sections/home/About";
import Faq from "@/components/sections/home/Faq";
import FinalCta from "@/components/sections/home/FinalCta";
import { homeMeta } from "@/seo/keywords";
import { pageMetadata } from "@/seo/metadata";
import {
  graph,
  organizationSchema,
  localBusinessSchema,
  websiteSchema,
  webPageSchema,
  faqSchema,
} from "@/seo/schema";
import { homeFaqs } from "@/data/faqs";

export const revalidate = 60;

export const metadata = pageMetadata({
  title: homeMeta.title,
  description: homeMeta.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          localBusinessSchema(),
          websiteSchema(),
          webPageSchema({
            path: "/",
            name: homeMeta.title,
            description: homeMeta.description,
          }),
          faqSchema(homeFaqs),
        )}
      />
      <Hero />
      <Clients />
      <Why />
      <Urgent />
      <Services />
      <Process />
      <OurWorkPreview />
      <Locations />
      <About />
      <Faq />
      <FinalCta />
    </>
  );
}
