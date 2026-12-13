import Image from "next/image";
import { cn } from "@/lib/cn";

// Shows a real photo when `src` is set (files go in /public/images),
// otherwise a labelled placeholder. Always pass descriptive alt text:
// Google Images is a real traffic source for local services.
export default function Picture({
  src,
  alt,
  label,
  ratio = "aspect-video",
  dark = false,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 400px",
  className,
}) {
  if (src) {
    return (
      <div className={cn("relative w-full overflow-hidden bg-line", ratio, className)}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={alt || label}
      className={cn(
        "flex w-full items-center justify-center p-4 text-center text-[13px]",
        dark ? "bg-[#222b3a] text-muted-lighter" : "bg-line text-muted",
        ratio,
        className,
      )}
    >
      <span>{label}</span>
    </div>
  );
}
