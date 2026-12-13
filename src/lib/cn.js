// Joins class names, skipping empty ones: cn("a", cond && "b") → "a b"
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
