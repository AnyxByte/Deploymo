import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function Story() {
  return (
    <Section aria-labelledby="story-title">
      <Container className="flex flex-wrap gap-12">
        <div className="flex flex-[1_1_360px] flex-col gap-3.5">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent">
            Who we are
          </p>
          <h2
            id="story-title"
            className="font-display text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.1]"
          >
            An on-ground manpower agency built around speed and trust
          </h2>
        </div>
        <div className="flex flex-[2_1_560px] flex-col gap-4 text-base leading-[1.75] text-[#374151]">
          <p>
            Deploymo is an{" "}
            <strong className="text-ink">
              event staffing and promotional manpower agency
            </strong>{" "}
            with 8+ years on the ground in Mumbai. We supply temporary staff for
            anything from a single anchor at a corporate evening to more than
            500 promoters for a city-wide launch, for one day or a campaign that
            runs for weeks.
          </p>
          <p>
            [Founding story: who started Deploymo, in which year, and the
            problem they saw in event staffing that made them start it.]
          </p>
          <p>
            Most agencies pass a requirement down a chain of vendors. We built
            our own direct network of trained, groomed staff living across
            Mumbai, Navi Mumbai and Thane, run by a full in-house team.
            That&apos;s what lets us deploy 500+ people in a day, guarantee
            urgent staff in 30 minutes, and brief every team on a Google Meet
            before they meet your customers.
          </p>
          <h3 className="mt-2 font-display text-xl font-bold text-ink">
            Who we work with
          </h3>
          <p>
            Event organisers, B2C and FMCG brands, exhibitors, corporates,
            wedding planners and food and delivery companies. We have staffed
            events and campaigns for brands including HDFC Bank, Tata
            Consultancy Services (TCS), Reliance and Jio, ITC, Westside, DMart,
            Lenskart, Tech Mahindra, Xiaomi and Zomato.
          </p>
        </div>
      </Container>
    </Section>
  );
}
