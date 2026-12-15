import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import CategoryCard from "@/components/services/CategoryCard";
import { serviceCategories } from "@/data/serviceCategories";

export default function Services() {
  return (
    <Section id="services" aria-labelledby="services-title">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="services-title"
            eyebrow="Our services"
            title="Event staffing services in Mumbai"
          />
          <ButtonLink href="/services" variant="dark">
            All services →
          </ButtonLink>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {serviceCategories.map((c) => (
            <li key={c.slug}>
              <CategoryCard category={c} headingLevel="h3" compact />
            </li>
          ))}
          <li>
            <div className="flex h-full flex-col justify-center gap-3 rounded-2xl border border-dashed border-accent-line bg-accent-bg p-6">
              <h3 className="font-display text-[21px] font-bold leading-snug text-ink">
                Need a different role?
              </h3>
              <p className="text-[15px] leading-relaxed text-muted">
                If it&apos;s temporary and on the ground, we can staff it.
              </p>
              <a
                href="#quote"
                className="font-semibold text-accent no-underline hover:text-accent-dark"
              >
                Ask for a quote →
              </a>
            </div>
          </li>
        </ul>
      </Container>
    </Section>
  );
}
