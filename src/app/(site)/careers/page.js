import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import FaqList from "@/components/ui/FaqList";
import JoinForm from "@/components/forms/JoinForm";
import { pageMetadata } from "@/seo/metadata";
import { graph, organizationSchema, websiteSchema, webPageSchema, breadcrumbSchema, faqSchema } from "@/seo/schema";
import { careerRoles, careerBenefits, careerRequirements, careerSteps, careerFaqs } from "@/data/careers";
import { waHref } from "@/data/site";

const title = "Event Staff Jobs in Mumbai | Work With Deploymo";
const description =
  "Part-time event jobs in Mumbai, Navi Mumbai and Thane: hostess, promoter, anchor, volunteer and exhibition staff. Work with big brands, pick your days. Apply on WhatsApp.";

export const metadata = pageMetadata({ title, description, path: "/careers" });

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          websiteSchema(),
          webPageSchema({ path: "/careers", name: title, description }),
          breadcrumbSchema([["Home", "/"], ["Work with us", "/careers"]]),
          faqSchema(careerFaqs),
        )}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Work with us" }]} />

      <section aria-labelledby="careers-title" className="bg-ink text-white">
        <Container className="flex flex-col gap-6 pb-12 pt-10 sm:pb-16 sm:pt-14">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-pale">Work with us</p>
          <h1 id="careers-title" className="max-w-[900px] font-display text-[clamp(36px,5.5vw,58px)] font-bold leading-[1.05] tracking-[-0.02em]">
            Event staff jobs in Mumbai
          </h1>
          <p className="max-w-[720px] text-[19px] leading-relaxed text-muted-light">
            Work as a hostess, promoter, anchor, volunteer or exhibition staff at events for big brands across Mumbai,
            Navi Mumbai and Thane. Choose the days that suit you and get paid for every event.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <ButtonLink href="#apply" size="lg">Apply now</ButtonLink>
            <ButtonLink href={waHref("Hi Deploymo, I want to work as event staff.")} variant="ghost" size="lg">
              <Icon name="whatsapp" size={18} /> Ask on WhatsApp
            </ButtonLink>
          </div>
          <p className="text-sm text-muted-lighter">No fee to join. Ever.</p>
        </Container>
      </section>

      {/* Roles */}
      <Section aria-labelledby="roles-title">
        <Container className="flex flex-col gap-10">
          <SectionHeading id="roles-title" eyebrow="Roles" title="Jobs you can apply for">
            <p className="text-base leading-relaxed text-muted">Pick one or more. Many people work in several roles.</p>
          </SectionHeading>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {careerRoles.map((r) => (
              <li key={r.id} className="flex flex-col gap-1.5 rounded-2xl border border-line p-5">
                <h3 className="font-display text-[17px] font-bold leading-snug text-ink">{r.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{r.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Why work with us */}
      <Section tone="grey" aria-labelledby="benefits-title">
        <Container className="flex flex-col gap-10">
          <SectionHeading id="benefits-title" eyebrow="Why Deploymo" title="Why work with us" />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {careerBenefits.map((b) => (
              <li key={b.title} className="flex flex-col gap-3 rounded-2xl bg-white p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-accent-bg text-accent">
                  <Icon name={b.icon} size={22} />
                </span>
                <h3 className="font-display text-lg font-bold text-ink">{b.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{b.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* How it works */}
      <Section aria-labelledby="steps-title">
        <Container className="flex flex-col gap-10">
          <SectionHeading id="steps-title" eyebrow="How it works" title="From application to your first event" />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {careerSteps.map((s) => (
              <li key={s.n} className="flex flex-col gap-2 border-t-2 border-accent pt-5">
                <span className="font-display text-sm font-bold text-accent">{s.n}</span>
                <h3 className="font-display text-lg font-bold text-ink">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Apply */}
      <Section tone="grey" id="apply" aria-labelledby="apply-title" className="scroll-mt-20">
        <Container className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <SectionHeading id="apply-title" eyebrow="Apply" title="Join Deploymo's event staff network">
              <p className="text-base leading-relaxed text-muted">
                Send your details on WhatsApp. We&apos;ll call you, verify your details and start sending you events that
                match your profile.
              </p>
            </SectionHeading>
            <div className="rounded-2xl bg-white p-6">
              <h3 className="mb-3 font-display text-lg font-bold text-ink">Who can apply</h3>
              <ul className="flex flex-col gap-2.5">
                {careerRequirements.map((r) => (
                  <li key={r} className="flex gap-3 text-[16px] leading-snug text-[#374151]">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 shrink-0 text-accent">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <JoinForm />
        </Container>
      </Section>

      <Section aria-labelledby="careers-faq-title">
        <Container narrow className="flex flex-col gap-8">
          <SectionHeading id="careers-faq-title" eyebrow="FAQ" title="Questions about working with us" />
          <FaqList items={careerFaqs} />
        </Container>
      </Section>
    </>
  );
}
