import { cn } from "@/lib/cn";

// Answers are in the HTML (open <details>), matching the FAQPage schema
// exactly, as Google requires.
export default function FaqList({ items, onGrey = false }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((f) => (
        <details key={f.q} open className={cn("rounded-[14px] px-6 py-5", onGrey ? "bg-white" : "bg-grey")}>
          <summary className="cursor-pointer list-none">
            <h3 className="inline font-sans text-[17px] font-semibold leading-snug text-ink">{f.q}</h3>
          </summary>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
