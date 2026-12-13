import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/work/ProjectCard";
import { projects } from "@/data/projects";
import { withMedia } from "@/lib/projectMedia";

// Homepage teaser: the first 3 projects from data/projects.js.
export default function OurWorkPreview() {
  const items = withMedia(projects.slice(0, 3));
  return (
    <Section id="work" tone="grey" aria-labelledby="work-preview-title">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading id="work-preview-title" eyebrow="Our work" title="Events and campaigns we've staffed in Mumbai" />
          <Link href="/our-work" className="font-semibold text-accent hover:text-accent-dark">
            See all our work →
          </Link>
        </div>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} href="/our-work" />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
