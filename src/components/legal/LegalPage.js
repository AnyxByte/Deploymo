import Link from "next/link";
import Container from "@/components/ui/Container";
import { site, telHref } from "@/data/site";

// Shared layout for /privacy and /terms.
// sections: [{ id, title, content: <JSX> }]
// Text in [square brackets] is a placeholder for the client to fill in.

// Styles the plain JSX inside each section (no typography plugin needed)
const prose =
  "text-[16px] leading-[1.75] text-[#374151] [&_p]:mb-4 [&_p:last-child]:mb-0 " +
  "[&_ul]:mb-4 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5 [&_ul:last-child]:mb-0 " +
  "[&_li]:pl-1 [&_li]:marker:text-accent [&_strong]:font-semibold [&_strong]:text-ink " +
  "[&_a]:font-semibold [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-accent-dark " +
  "[&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-ink";

export default function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
  otherPage,
}) {
  return (
    <>
      <section aria-labelledby="legal-title" className="bg-ink text-white">
        <Container className="flex flex-col gap-5 pb-12 pt-10 sm:pb-16 sm:pt-14">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-pale">
            {eyebrow}
          </p>
          <h1
            id="legal-title"
            className="font-display text-[clamp(36px,5.5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em]"
          >
            {title}
          </h1>
          <p className="max-w-[720px] text-[18px] leading-relaxed text-muted-light">
            {intro}
          </p>
          <p className="text-sm text-muted-lighter">
            Last updated: <time dateTime={updated.iso}>{updated.label}</time>
          </p>
        </Container>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          {/* Table of contents: list on mobile, sticky sidebar on desktop */}
          <nav
            aria-label="On this page"
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <p className="mb-3 text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
              On this page
            </p>
            <ol className="flex flex-col gap-1 border-l-2 border-line">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-0.5 block border-l-2 border-transparent py-1 pl-4 text-[15px] text-muted no-underline hover:border-accent hover:text-ink"
                  >
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="flex max-w-[760px] flex-col gap-12">
            {sections.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-title`}
                className="scroll-mt-24"
              >
                <h2
                  id={`${s.id}-title`}
                  className="mb-4 font-display text-[clamp(22px,2.6vw,28px)] font-bold leading-tight text-ink"
                >
                  <span className="text-accent">{i + 1}.</span> {s.title}
                </h2>
                <div className={prose}>{s.content}</div>
              </section>
            ))}

            {/* Contact box */}
            <aside className="rounded-2xl border border-accent-line bg-accent-bg p-6 sm:p-8">
              <p className="mb-2 font-display text-xl font-bold text-ink">
                Questions about this page?
              </p>
              <p className="mb-4 leading-relaxed text-[#374151]">
                Write to us at{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-accent underline underline-offset-2"
                >
                  {site.email}
                </a>{" "}
                or call{" "}
                <a
                  href={telHref}
                  className="font-semibold text-accent underline underline-offset-2"
                >
                  {site.phoneDisplay}
                </a>{" "}
                (Mon–Sat, 9 am–8 pm).
              </p>
              <Link
                href={otherPage.href}
                className="font-semibold text-ink underline underline-offset-2 hover:text-accent"
              >
                Read our {otherPage.label} →
              </Link>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
