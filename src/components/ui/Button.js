import Link from "next/link";
import { cn } from "@/lib/cn";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold no-underline transition-colors cursor-pointer";

const variants = {
  primary: "bg-accent text-white hover:bg-accent-dark hover:text-white",
  dark: "bg-ink text-white hover:bg-ink-3 hover:text-white",
  ghost: "border border-[#3a4352] text-white hover:bg-ink-3 hover:text-white",
  white: "bg-white text-accent-dark hover:bg-accent-bg hover:text-accent-dark",
};

const sizes = {
  sm: "min-h-11 rounded-[10px] px-3 text-sm sm:px-[18px] sm:text-[15px]",
  md: "min-h-11 rounded-[10px] px-[18px] text-[15px]",
  lg: "min-h-[52px] rounded-xl px-6 text-[17px]",
  block: "min-h-[50px] w-full rounded-xl px-6 text-base",
};

export function buttonClasses({ variant = "primary", size = "md", className } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

// Internal paths ("/contact") use Next.js <Link>; everything else
// (tel:, mailto:, https://wa.me, #quote) is a plain <a>.
export default function ButtonLink({ href, variant, size, className, children, ...props }) {
  const classes = buttonClasses({ variant, size, className });
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}
