// Sanity connection settings. The values come from .env.local (and from
// Vercel → Project → Settings → Environment Variables in production).
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-12-01";

// The site still builds before Sanity is set up; the blog just shows no posts.
export const isSanityConfigured = Boolean(projectId);
