import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { serviceCategories } from "@/data/serviceCategories";

export default function ServicesBehind() {
  return (
    <Section aria-labelledby="services-behind-title">
      <Container className="flex flex-col gap-8">
        <SectionHeading
          id="services-behind-title"
          eyebrow="What we can do for you"
          title="The services behind these projects"
        >
          <p className="text-base leading-relaxed text-muted">
            Every project above used one or more of our event staffing services.
            Pick the one you need.
          </p>
        </SectionHeading>
        <ul className="flex flex-wrap gap-2.5">
          {serviceCategories.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="inline-flex min-h-11 items-center rounded-full border border-[#d1d5db] px-4 text-[15px] font-medium text-ink no-underline transition-colors hover:border-accent hover:text-accent"
              >
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
