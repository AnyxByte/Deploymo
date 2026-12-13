"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import MediaLightbox from "./MediaLightbox";
import { cn } from "@/lib/cn";

// Filterable grid of projects. Every project is in the server HTML (good for
// SEO); the filter only hides cards in the browser.
export default function ProjectGallery({ projects, categories }) {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null); // { slug, index }

  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const openProject = open && projects.find((p) => p.slug === open.slug);
  const counts = Object.fromEntries(categories.map((c) => [c, projects.filter((p) => p.category === c).length]));

  return (
    <>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {["All", ...categories].filter((c) => c === "All" || counts[c] > 0).map((c) => {
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c)}
              className={cn(
                "min-h-11 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors",
                active ? "border-ink bg-ink text-white" : "border-[#d1d5db] bg-white text-ink hover:border-ink",
              )}
            >
              {c}
              <span className={cn("ml-1.5", active ? "text-muted-light" : "text-muted")}>
                {c === "All" ? projects.length : counts[c]}
              </span>
            </button>
          );
        })}
      </div>

      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => {
          const featured = p.featured && filter === "All";
          return (
            <li key={p.slug} className={cn(featured && "md:col-span-2")}>
              <ProjectCard project={p} featured={featured} onOpen={() => setOpen({ slug: p.slug, index: 0 })} />
            </li>
          );
        })}
      </ul>

      {openProject && (
        <MediaLightbox
          project={openProject}
          index={open.index}
          onIndexChange={(index) => setOpen({ slug: open.slug, index })}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
