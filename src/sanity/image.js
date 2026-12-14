import { createImageUrlBuilder } from "@sanity/image-url";
import { dataset, projectId } from "./env";

const builder = createImageUrlBuilder({ projectId: projectId || "missing", dataset });

// urlFor(image).width(1200).url() → a resized image from Sanity's CDN
export function urlFor(source) {
  return builder.image(source).auto("format").fit("max");
}
