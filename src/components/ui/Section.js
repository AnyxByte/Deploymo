import { cn } from "@/lib/cn";

const tones = {
  white: "bg-white text-ink",
  grey: "bg-grey text-ink",
  dark: "bg-ink text-white",
  accent: "bg-accent text-white",
  cream: "border-y border-accent-line bg-accent-bg text-ink",
};

// A full-width page section with standard vertical spacing.
export default function Section({ tone = "white", className, children, ...props }) {
  return (
    <section className={cn("py-16 sm:py-24", tones[tone], className)} {...props}>
      {children}
    </section>
  );
}
