import UrgentStrip from "@/components/layout/UrgentStrip";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";

// Shared frame for every page in the (site) folder: strip, header, footer.
// The "(site)" folder name is not part of the URL.
export default function SiteLayout({ children }) {
  return (
    <>
      <UrgentStrip />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
