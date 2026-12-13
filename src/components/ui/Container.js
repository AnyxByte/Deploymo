import { cn } from "@/lib/cn";

// Page-width wrapper. `narrow` is for reading-width content like FAQs.
export default function Container({ as: Tag = "div", narrow = false, className, children, ...props }) {
  return (
    <Tag
      className={cn("mx-auto w-full px-5 sm:px-7", narrow ? "max-w-[860px]" : "max-w-[1300px]", className)}
      {...props}
    >
      {children}
    </Tag>
  );
}
