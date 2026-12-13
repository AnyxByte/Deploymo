import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

function Cover({ project, featured }) {
  const first = project.media[0];
  const photos = project.media.filter((m) => m.type === "image").length;
  const videos = project.media.length - photos;

  return (
    <div className={cn("relative w-full overflow-hidden bg-ink", featured ? "aspect-[16/9]" : "aspect-[4/3]")}>
      {first?.type === "image" && (
        <Image
          src={first.src}
          alt={first.alt}
          fill
          sizes={featured ? "(max-width: 1024px) 100vw, 800px" : "(max-width: 768px) 100vw, 400px"}
          className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
      )}
      {first?.type === "video" &&
        (first.poster ? (
          <Image src={first.poster} alt={first.alt} fill sizes="400px" className="object-cover" />
        ) : (
          <video src={`${first.src}#t=0.5`} preload="metadata" muted playsInline aria-hidden="true" className="size-full object-cover" />
        ))}

      {/* No media yet: a branded block instead of an empty box */}
      {!first && (
        <div className="flex size-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#1f2633,#0b0f19_70%)] p-6 text-center">
          <span className="font-display text-[clamp(24px,3vw,36px)] font-bold leading-tight text-white/90">{project.brand}</span>
        </div>
      )}

      {/* Bottom shade so text stays readable on photos */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 to-transparent" />

      {project.stat && (
        <p className="absolute bottom-4 left-5 text-white">
          <span className="block font-display text-[40px] font-bold leading-none text-accent-soft">{project.stat.value}</span>
          <span className="text-sm font-medium">{project.stat.label}</span>
        </p>
      )}

      {project.media.length > 0 && (
        <span className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
          {photos > 0 && (
            <span className="inline-flex items-center gap-1">
              <Icon name="images" size={14} /> {photos}
            </span>
          )}
          {videos > 0 && (
            <span className="inline-flex items-center gap-1">
              <Icon name="play" size={12} /> {videos}
            </span>
          )}
        </span>
      )}

      {videos > 0 && photos === 0 && (
        <span aria-hidden="true" className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink">
          <Icon name="play" size={22} />
        </span>
      )}
    </div>
  );
}

// onOpen: opens the photo/video viewer (Our Work page).
// href: links the card somewhere instead (homepage preview).
export default function ProjectCard({ project, featured = false, onOpen, href }) {
  const hasMedia = project.media.length > 0;
  const cover = <Cover project={project} featured={featured} />;

  let coverBlock = cover;
  if (href) {
    coverBlock = (
      <Link href={href} aria-label={`${project.brand}: see our work`} className="block">
        {cover}
      </Link>
    );
  } else if (hasMedia && onOpen) {
    coverBlock = (
      <button type="button" onClick={onOpen} aria-label={`View photos and videos: ${project.brand}`} className="block w-full cursor-pointer text-left">
        {cover}
      </button>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:shadow-[0_16px_40px_rgba(11,15,25,0.10)]">
      {coverBlock}

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-accent">{project.brand}</p>
          <span className="rounded-full bg-grey px-2.5 py-0.5 text-xs font-medium text-muted">{project.category}</span>
        </div>
        <h3 className={cn("font-display font-bold leading-snug", featured ? "text-2xl" : "text-xl")}>{project.title}</h3>
        <p className="text-[15px] leading-relaxed text-muted">{project.summary}</p>

        <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink">
          <li className="inline-flex items-center gap-1.5">
            <Icon name="calendar" size={16} stroke="#C2410C" /> {project.date}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Icon name="pin" size={16} stroke="#C2410C" /> {project.location}
          </li>
        </ul>

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-3" aria-label="Services delivered">
          {project.services.map((s) => (
            <li key={s} className="rounded-md border border-line px-2 py-1 text-xs font-medium text-muted">
              {s}
            </li>
          ))}
        </ul>

        {!href && hasMedia && onOpen && (
          <button
            type="button"
            onClick={onOpen}
            className="mt-2 inline-flex cursor-pointer items-center gap-1.5 self-start text-[15px] font-semibold text-accent hover:text-accent-dark"
          >
            View photos &amp; videos <Icon name="arrow" size={16} />
          </button>
        )}
      </div>
    </article>
  );
}
