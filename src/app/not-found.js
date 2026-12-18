import UrgentStrip from "@/components/layout/UrgentStrip";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import NotFoundContent from "@/components/layout/NotFoundContent";

// URLs that match no page at all (e.g. /some-old-page). These are outside
// the (site) layout, so this file adds the header and footer itself.
// Shown for any URL that doesn't exist. One "noindex" tag and no canonical,
// so Google drops the URL instead of treating it as the homepage.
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
      <main id="main">
        <NotFoundContent />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
