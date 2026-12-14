// "2026-12-20T…" → "20 Dec 2026"
export function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

// Characters of plain text → minutes to read (≈ 1000 characters a minute)
export function readingMinutes(characters = 0) {
  return Math.max(1, Math.round(characters / 1000));
}

// "How much does it cost?" → "how-much-does-it-cost"
export function slugify(text = "") {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

export function blockText(block) {
  return (block.children || []).map((c) => c.text).join("");
}

// The H2s of a post, for the table of contents
export function headingsOf(body = []) {
  return body
    .filter((b) => b._type === "block" && b.style === "h2")
    .map((b) => ({ id: slugify(blockText(b)), text: blockText(b) }));
}
