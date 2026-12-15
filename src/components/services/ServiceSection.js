import Image from "next/image";
import { buttonClasses } from "@/components/ui/Button";

export default function ServiceSection({
  id,
  h2,
  text,
  tasks,
  idealFor,
  cta,
  image,
  reverse = false,
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-28 border-t border-line py-12 first:border-t-0 first:pt-0 sm:py-14"
    >
      <div
        className={`grid items-start gap-8 lg:grid-cols-2 lg:gap-14 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}
      >
        <div className="flex flex-col gap-4">
          <h2
            id={`${id}-title`}
            className="font-display text-[clamp(26px,3.2vw,36px)] font-bold leading-tight text-ink"
          >
            {h2}
          </h2>
          <p className="text-[17px] leading-relaxed text-[#374151]">{text}</p>
          {idealFor?.length > 0 && (
            <div className="flex flex-col gap-2.5 pt-1">
              <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">
                Ideal for
              </p>
              <ul className="flex flex-wrap gap-2">
                {idealFor.map((x) => (
                  <li
                    key={x}
                    className="rounded-full bg-accent-bg px-3.5 py-1.5 text-sm font-medium text-accent-dark"
                  >
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <a
            href="#quote"
            className={buttonClasses({ className: "mt-2 self-start" })}
          >
            {cta} <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="flex flex-col gap-5">
          {image && (
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-line">
              <Image
                src={image}
                alt={h2}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                quality={70}
                className="object-cover"
              />
            </div>
          )}
          <div className="rounded-2xl bg-grey p-6 sm:p-7">
            <h3 className="mb-4 font-display text-lg font-bold text-ink">
              What they do
            </h3>
            <ul className="flex flex-col gap-3">
              {tasks.map((t) => (
                <li
                  key={t}
                  className="flex gap-3 text-[16px] leading-snug text-[#374151]"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-accent"
                  >
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
