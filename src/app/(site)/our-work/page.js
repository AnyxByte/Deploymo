import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Clients from "@/components/sections/home/Clients";
import WorkHero from "@/components/sections/work/WorkHero";
import ServicesBehind from "@/components/sections/work/ServicesBehind";
import QuoteCta from "@/components/sections/shared/QuoteCta";
import ProjectGallery from "@/components/work/ProjectGallery";
import { pageMetadata } from "@/seo/metadata";
import {
  graph,
  organizationSchema,
  localBusinessSchema,
  websiteSchema,
  breadcrumbSchema,
  collectionPageSchema,
} from "@/seo/schema";
import { projects, projectCategories } from "@/data/projects";
import { withMedia } from "@/lib/projectMedia";

// Primary keyword: "event staffing projects mumbai"
const title = "Our Work | Event Staffing Projects in Mumbai | Deploymo";
const description =
  "Event staffing projects by Deploymo: 270+ volunteers for the Tata Mumbai Marathon, 200+ staff in a day for Zomato, Comic Con, IHG, Zeno Health and more.";

export const metadata = pageMetadata({ title, description, path: "/our-work" });

export default function OurWorkPage() {
  // Reads photos/videos from public/work/<slug>/ at build time
  const items = withMedia(projects);

  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          localBusinessSchema(),
          websiteSchema(),
          collectionPageSchema({
            path: "/our-work",
            name: title,
            description,
            items: items.map((p) => ({
              name: `${p.brand}: ${p.title}`,
              description: p.summary,
              image: p.media.find((m) => m.type === "image")?.src,
            })),
          }),
          breadcrumbSchema([
            ["Home", "/"],
            ["Our work", "/our-work"],
          ]),
        )}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Our work" }]}
      />
      <WorkHero />

      <Section tone="grey" aria-labelledby="projects-title">
        <Container className="flex flex-col gap-8">
          <SectionHeading
            id="projects-title"
            eyebrow="Projects"
            title="Events and campaigns we've staffed"
          >
            <p className="text-base leading-relaxed text-muted">
              Filter by type, and tap any project to see photos and videos from
              the event.
            </p>
          </SectionHeading>
          <ProjectGallery projects={items} categories={projectCategories} />
        </Container>
      </Section>

      <Clients />
      <ServicesBehind />
      <QuoteCta
        eyebrow="Your event next"
        title="Want results like these at your event?"
        text="Tell us the roles, headcount, dates and venue, and we'll send you a quote."
      />
    </>
  );
}
