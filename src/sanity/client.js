import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, isSanityConfigured } from "./env";

export const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: true })
  : null;

// New or edited posts appear on the site within this many seconds of
// the founder pressing "Publish". No rebuild or redeploy needed.
export const REVALIDATE_SECONDS = 60;

export async function sanityFetch(query, params = {}, fallback = null) {
  if (!client) return fallback;
  try {
    return await client.fetch(query, params, { next: { revalidate: REVALIDATE_SECONDS, tags: ["sanity"] } });
  } catch (err) {
    console.error("[sanity] fetch failed:", err.message);
    return fallback;
  }
}
