import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import LegalPage from "@/components/legal/LegalPage";
import { pageMetadata } from "@/seo/metadata";
import {
  graph,
  organizationSchema,
  websiteSchema,
  webPageSchema,
  breadcrumbSchema,
} from "@/seo/schema";
import { site } from "@/data/site";

const title = "Privacy Policy | Deploymo";
const description =
  "How Deploymo collects, uses and protects personal data from clients, event staff and website visitors, and how to exercise your rights under India's DPDP Act.";
const updated = { iso: "2026-12-14", label: "14 December 2026" };

export const metadata = pageMetadata({ title, description, path: "/privacy" });

const a = site.address;
const address = `${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}`;
const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

const sections = [
  {
    id: "who-we-are",
    title: "Who we are",
    content: (
      <>
        <p>
          {site.legalName} is an event staffing and promotional manpower agency
          based at {address}, India. We decide why and how your personal data is
          used, so we are the &ldquo;Data Fiduciary&rdquo; under the Digital
          Personal Data Protection Act, 2023 .
        </p>
        <p>
          This policy covers {site.url.replace("https://", "")}, our phone,
          email and WhatsApp channels, and the staffing services we provide to
          clients.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What personal data we collect",
    content: (
      <>
        <h3>If you are a client or enquire about staff</h3>
        <ul>
          <li>Your name, phone number, email address and company name.</li>
          <li>
            Event details: the roles you need, how many staff, event dates and
            venue.
          </li>
          <li>
            Billing details such as company name, GST number and billing
            address.
          </li>
          <li>Anything you tell us on calls, email or WhatsApp.</li>
        </ul>
        <h3>If you work with us as event staff</h3>
        <ul>
          <li>
            Your name, phone number, email address, age, city and languages
            spoken.
          </li>
          <li>
            Photos, height and experience, so we can match you to the right
            events.
          </li>
          <li>
            Identity and address documents, used to verify you before
            deployment.
          </li>
          <li>Bank or UPI details, used only to pay you.</li>
          <li>Attendance and performance notes from the events you work at.</li>
        </ul>
        <h3>If you visit our website</h3>
        <ul>
          <li>
            Technical data such as IP address, browser, device type and pages
            visited, collected by our hosting provider and analytics tools (see{" "}
            <a href="#cookies">Cookies and analytics</a>).
          </li>
        </ul>
        <p>
          Our quote form does not store your details on our servers. When you
          press send, it opens WhatsApp with your message filled in, and we
          receive it only if you choose to send it.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your data",
    content: (
      <ul>
        <li>
          To reply to enquiries, prepare quotes and plan staffing for your
          event.
        </li>
        <li>To shortlist, verify, brief, deploy and pay event staff.</li>
        <li>To raise invoices, collect payments and keep accounts.</li>
        <li>To send you updates about a booking you have made with us.</li>
        <li>To understand how people use our website so we can improve it.</li>
        <li>
          To meet our legal, tax and regulatory obligations and to resolve
          disputes.
        </li>
      </ul>
    ),
  },
  {
    id: "legal-basis",
    title: "Why we are allowed to use it",
    content: (
      <>
        <p>
          We process personal data on one of these grounds under the DPDP Act:
        </p>
        <ul>
          <li>
            <strong>Your consent</strong>, given when you contact us, send us
            your details or register to work with us. You can withdraw consent
            at any time (see <a href="#your-rights">Your rights</a>).
          </li>
          <li>
            <strong>Legitimate uses</strong> allowed by law, such as when you
            voluntarily give us data for a specific purpose, or when we must
            keep records to comply with law.
          </li>
        </ul>
        <p>
          Withdrawing consent does not affect anything we did before you
          withdrew it. If you withdraw consent, we may no longer be able to
          offer you staff or deploy you at events.
        </p>
      </>
    ),
  },
  {
    id: "event-photos",
    title: "Event photos and videos",
    content: (
      <>
        <p>
          We photograph and film some events to show our work, for example on
          our <Link href="/our-work">Our Work</Link> page and on social media.
          Event staff and attendees may appear in these photos and videos.
        </p>
        <p>
          If you appear in a photo or video and want it removed, email {mail}{" "}
          with a link to it or a short description. We will remove it within 3
          working days.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    content: (
      <>
        <p>
          We never sell your personal data. We share it only when needed, with:
        </p>
        <ul>
          <li>
            <strong>Our clients</strong>, who receive the name, photo and
            relevant experience of staff proposed or deployed at their event.
          </li>
          <li>
            <strong>Service providers</strong> who help us run our business,
            such as website hosting (Vercel), Google (Analytics, Maps and
            email), WhatsApp (Meta), and our accountants and payment providers.
            They may use the data only to provide their service to us.
          </li>
          <li>
            <strong>Government and law enforcement</strong>, when the law
            requires it.
          </li>
        </ul>
        <p>
          Some of these providers store data outside India. Where that happens,
          we rely on transfers that Indian law permits.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and analytics",
    content: (
      <>
        <p>
          Our website uses only the cookies it needs to work, plus Google
          Analytics if it is enabled. Google Analytics uses cookies to count
          visits and see which pages are useful. It does not tell us who you
          are.
        </p>
        <p>
          You can block or delete cookies in your browser settings, and you can
          opt out of Google Analytics with Google&apos;s{" "}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            rel="noopener noreferrer"
            target="_blank"
          >
            opt-out browser add-on
          </a>
          . The site will still work.
        </p>
        <p>
          The map on our <Link href="/contact">Contact</Link> page is provided
          by Google Maps, which may set its own cookies under Google&apos;s
          privacy policy.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    content: (
      <ul>
        <li>
          Enquiries that do not become bookings: up to 3 months after our last
          contact.
        </li>
        <li>
          Client and booking records, including invoices: as long as tax and
          accounting law requires, usually 8 years.
        </li>
        <li>
          Event staff profiles: while you remain registered with us, and up to 3
          months after your last event.
        </li>
        <li>
          Identity documents: deleted once verification is complete, unless law
          requires us to keep them longer.
        </li>
      </ul>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    content: (
      <p>
        We use reasonable security measures to protect personal data, including
        access controls, secure HTTPS connections and limiting access to staff
        who need it. No method of storage or transfer is completely secure. If a
        personal data breach happens, we will inform affected people and the
        Data Protection Board of India as the law requires.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    content: (
      <>
        <p>Under the DPDP Act you have the right to:</p>
        <ul>
          <li>
            Get a summary of the personal data we hold about you and how we use
            it.
          </li>
          <li>Ask us to correct, complete or update your data.</li>
          <li>Ask us to erase your data when it is no longer needed.</li>
          <li>Withdraw your consent at any time.</li>
          <li>
            Nominate another person to exercise these rights if you die or
            become unable to.
          </li>
          <li>Raise a complaint with us and get a response.</li>
        </ul>
        <p>
          To use any of these rights, email {mail} from the email address or
          phone number you used with us. We will reply within 2 days.
        </p>
      </>
    ),
  },
  {
    id: "grievances",
    title: "Grievance officer",
    content: (
      <>
        <p>
          If you have a complaint about how we handle your personal data,
          contact:
        </p>
        <p>
          <strong>Zaid Khan</strong>
          <br />
          {site.legalName}, {address}
          <br />
          Email: {mail}
        </p>
        <p>
          If you are not satisfied with our response, you can complain to the
          Data Protection Board of India.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    content: (
      <p>
        Our website and services are meant for adults. We do not knowingly
        collect personal data from anyone under 18, and all event staff we
        deploy must be at least 18 years old. If you believe a child has sent us
        their data, email {mail} and we will delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <p>
        We may update this policy when our services or the law change. The
        &ldquo;Last updated&rdquo; date at the top shows when it last changed.
        If a change significantly affects how we use your data, we will tell you
        before it takes effect.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          websiteSchema(),
          {
            ...webPageSchema({ path: "/privacy", name: title, description }),
            dateModified: updated.iso,
          },
          breadcrumbSchema([
            ["Home", "/"],
            ["Privacy Policy", "/privacy"],
          ]),
        )}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <LegalPage
        eyebrow="Legal"
        title="Privacy Policy"
        intro="How Deploymo collects, uses and protects the personal data of our clients, event staff and website visitors, and the choices you have."
        updated={updated}
        sections={sections}
        otherPage={{ label: "Terms of Service", href: "/terms" }}
      />
    </>
  );
}
