import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/Button";
import { urgentSteps } from "@/data/home";
import { site, telHref } from "@/data/site";

export default function Urgent() {
  return (
    <section aria-labelledby="urgent-title" className="border-y border-accent-line bg-accent-bg text-ink">
      <Container className="flex flex-wrap items-center gap-12 py-16 sm:py-[72px]">
        <div className="flex flex-[1_1_420px] flex-col items-start gap-4">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent">Deploymo Rapid</p>
          <h2 id="urgent-title" className="font-display text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.1]">
            Urgent event staff in Mumbai, on-site in 30 minutes
          </h2>
          <p className="text-[19px] font-semibold">Forgot to book staff? Event already started? We&apos;ve got you.</p>
          <p className="text-base leading-relaxed text-muted">
            Most agencies need a day or two. We guarantee urgent deployment within 30 minutes of your approval,
            across Mumbai, Navi Mumbai and Thane.
          </p>
          <ButtonLink href={telHref} variant="dark" size="lg">Call now: {site.phoneDisplay}</ButtonLink>
        </div>

        <ol className="flex flex-[1_1_420px] flex-col gap-3.5">
          {urgentSteps.map((s) => (
            <li key={s.time} className="flex items-center gap-[18px] rounded-[14px] border border-accent-line bg-white px-[22px] py-[18px] text-base">
              <span
                className={`min-w-16 shrink-0 rounded-lg px-2.5 py-1.5 text-center font-display text-[15px] font-bold text-white ${s.dark ? "bg-ink" : "bg-accent"}`}
              >
                {s.time}
              </span>
              <span>
                <strong>{s.strong}</strong> {s.rest}
              </span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
