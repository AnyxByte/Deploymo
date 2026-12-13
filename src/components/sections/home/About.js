import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

// Crawlable copy that explains who Deploymo is, using the main keywords
// naturally. Written for people first.
export default function About() {
  return (
    <Section id="about" aria-labelledby="about-title">
      <Container className="flex flex-wrap gap-12">
        <div className="flex flex-[1_1_360px] flex-col gap-3.5">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent">About Deploymo</p>
          <h2 id="about-title" className="font-display text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.1]">
            Mumbai&apos;s on-ground manpower agency for events and brand promotions
          </h2>
        </div>
        <div className="flex flex-[2_1_560px] flex-col gap-4 text-base leading-[1.75] text-[#374151]">
          <p>
            Deploymo is an <strong className="text-ink">event staffing and promotional manpower agency</strong> with
            8+ years on the ground in Mumbai. We supply temporary staff, from a single anchor for a corporate evening
            to 500+ promoters for a city-wide launch. We have staffed events and campaigns for brands including HDFC
            Bank, Tata Consultancy Services (TCS), Reliance and Jio, ITC, Westside, DMart, Lenskart, Tech Mahindra,
            Xiaomi and Zomato.
          </p>
          <p>
            Unlike agencies that pass your requirement down a chain of vendors, we work with a direct network of
            trained, groomed staff across Mumbai, Navi Mumbai and Thane. Every team is briefed on a Google Meet
            before deployment and arrives groomed and ready to work.
          </p>
          <h3 className="mt-2 font-display text-xl font-bold text-ink">Events we staff</h3>
          <p>
            Corporate conferences and award nights, exhibitions and trade fairs, mall activations and product
            sampling, roadshows, college fests, weddings, marathons and festival-season manpower for food and
            delivery brands.
          </p>
        </div>
      </Container>
    </Section>
  );
}
