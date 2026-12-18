import Link from "next/link";
import UrgentStrip from "@/components/layout/UrgentStrip";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/Button";
import { serviceCategories } from "@/data/serviceCategories";

export const metadata = {
  title: { absolute: "Page not found | Deploymo" },
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <>
      <UrgentStrip />
      <Header />
      <main id="main" className="bg-ink text-white">
        <Container className="flex flex-col gap-6 py-20 sm:py-28">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-pale">
            404
          </p>
          <h1 className="max-w-[760px] font-display text-[clamp(34px,5vw,52px)] font-bold leading-[1.08]">
            This page doesn&apos;t exist, but we can still staff your event
          </h1>
          <p className="max-w-[640px] text-[18px] leading-relaxed text-muted-light">
            The link may be old or mistyped. Try one of these instead:
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/" size="lg">
              Go to homepage
            </ButtonLink>
            <ButtonLink href="/contact" variant="ghost" size="lg">
              Contact us
            </ButtonLink>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {serviceCategories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={c.href}
                  className="inline-block rounded-full border border-[#3a4352] px-4 py-2 text-[15px] text-white no-underline hover:border-accent-soft hover:text-accent-pale"
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
