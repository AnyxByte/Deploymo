import { cn } from "@/lib/cn";

// Eyebrow + H2 (+ optional intro). Every section H2 should carry a search
// phrase, e.g. "Event staffing services in Mumbai".
export default function SectionHeading({ id, eyebrow, title, dark = false, center = false, className, children }) {
  return (
    <div className={cn("flex max-w-[760px] flex-col gap-3.5", center && "mx-auto items-center text-center", className)}>
      {eyebrow && (
        <p className={cn("text-[13px] font-bold uppercase tracking-[0.1em]", dark ? "text-accent-pale" : "text-accent")}>
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="font-display text-[clamp(30px,4vw,44px)] font-bold leading-[1.1] tracking-[-0.01em]">
        {title}
      </h2>
      {children}
    </div>
  );
}
