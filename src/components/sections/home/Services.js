import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { services } from "@/data/services";

function ServiceCard({ href, title, text, cta, variant = "default" }) {
  const styles = {
    default: "bg-grey text-ink hover:text-ink",
    dark: "bg-ink text-white hover:text-white",
    more: "justify-center border border-dashed border-accent-pale bg-accent-bg text-ink hover:text-ink",
  };
  return (
    <Link
      href={href}
      className={cn(
        "flex h-full flex-col gap-3 rounded-2xl p-7 no-underline transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(11,15,25,0.08)] motion-reduce:transition-none",
        styles[variant],
      )}
    >
      <h3 className="font-display text-[21px] font-bold leading-snug">{title}</h3>
      <p className={cn("text-[15px] leading-relaxed", variant === "dark" ? "text-muted-light" : "text-muted")}>{text}</p>
      <span className={cn("mt-auto text-[15px] font-semibold", variant === "dark" ? "text-accent-pale" : "text-accent")}>
        {cta} →
      </span>
    </Link>
  );
}

export default function Services() {
  return (
    <Section id="services" aria-labelledby="services-title">
      <Container className="flex flex-col gap-12">
        <SectionHeading id="services-title" eyebrow="Our services" title="Event staffing services in Mumbai" />
        {/* Each card is a crawlable link with keyword-rich anchor text */}
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.href}>
              <ServiceCard {...s} variant={s.featured ? "dark" : "default"} />
            </li>
          ))}
          <li>
            <ServiceCard
              href="/services"
              title="Need another role?"
              text="If it's temporary and on-ground, we staff it."
              cta="See all services"
              variant="more"
            />
          </li>
        </ul>
      </Container>
    </Section>
  );
}
