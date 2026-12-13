import fs from "node:fs";
import path from "node:path";

const IMAGE = /\.(jpe?g|png|webp|avif)$/i;
const VIDEO = /\.(mp4|webm)$/i;

// Reads public/work/<slug>/ at build time and returns its photos and videos.
// Runs on the server only, so nothing is sent to the browser except the list.
export function getProjectMedia(slug, title) {
  const dir = path.join(process.cwd(), "public", "work", slug);
  if (!fs.existsSync(dir)) return [];

  const files = fs
    .readdirSync(dir)
    .filter((f) => !f.startsWith("."))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const posters = new Set(files.filter((f) => /-poster\.(jpe?g|png|webp)$/i.test(f)));

  const media = [];
  let photoNo = 0;
  let videoNo = 0;
  for (const file of files) {
    if (posters.has(file)) continue;
    const src = `/work/${slug}/${file}`;
    if (IMAGE.test(file)) {
      photoNo += 1;
      media.push({ type: "image", src, alt: `Deploymo staff at ${title}, photo ${photoNo}`, cover: /^cover\./i.test(file) });
    } else if (VIDEO.test(file)) {
      videoNo += 1;
      const base = file.replace(VIDEO, "");
      const poster = files.find((f) => posters.has(f) && f.startsWith(`${base}-poster.`));
      media.push({ type: "video", src, poster: poster ? `/work/${slug}/${poster}` : null, alt: `Video of Deploymo staff at ${title}, clip ${videoNo}` });
    }
  }
  // cover.jpg (if any) goes first
  media.sort((a, b) => Number(Boolean(b.cover)) - Number(Boolean(a.cover)));
  return media;
}

// All projects with their media attached.
export function withMedia(projects) {
  return projects.map((p) => ({ ...p, media: getProjectMedia(p.slug, `${p.brand}: ${p.title}`) }));
}
