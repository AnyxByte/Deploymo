import localFont from "next/font/local";
import { site } from "@/data/site";
import { homeMeta, keywords } from "@/seo/keywords";
import "./globals.css";
import Analytics from "@/components/seo/Analytics";

// Fonts are self-hosted from npm: no request to Google, no layout shift.
const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});
const grotesk = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  display: "swap",
  variable: "--font-grotesk",
});

// Site-wide SEO defaults. Each page overrides title, description and canonical.
export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: homeMeta.title, template: "%s | Deploymo" },
  description: homeMeta.description,
  applicationName: site.name,
  keywords: [keywords.home.primary, ...keywords.home.secondary.slice(0, 4)],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: homeMeta.title,
    description: homeMeta.description,
  },
  twitter: {
    card: "summary_large_image",
    title: homeMeta.title,
    description: homeMeta.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // TODO: paste the token from Google Search Console → Settings → Ownership.
  // verification: { google: "xxxxxxxx" },
  category: "business",
};

export const viewport = {
  themeColor: "#0B0F19",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${grotesk.variable} scroll-smooth`}
    >
      <body className="bg-white font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-white focus:px-4 focus:py-3"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
