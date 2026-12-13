"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

export default function MediaLightbox({
  project,
  index,
  onIndexChange,
  onClose,
}) {
  const closeRef = useRef(null);
  const media = project.media;
  const item = media[index];
  const count = media.length;
  const [loadedSrc, setLoadedSrc] = useState(null);
  const loaded = loadedSrc === item.src;

  const go = useCallback(
    (step) => onIndexChange((index + step + count) % count),
    [index, count, onIndexChange],
  );

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    }
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [go, onClose]);

  // Photos either side of the current one, loaded ahead of time
  const neighbours =
    count > 1
      ? [media[(index + 1) % count], media[(index - 1 + count) % count]]
      : [];

  const navBtn =
    "absolute top-1/2 z-10 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/25";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.brand}: photos and videos`}
      className="fixed inset-0 z-[100] flex flex-col bg-[#05070c] text-white"
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between gap-4 px-5 py-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="truncate font-display text-lg font-bold">
            {project.brand}
          </p>
          <p className="text-sm text-muted-lighter">
            {index + 1} / {count}
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 hover:bg-white/25"
        >
          <Icon name="close" size={22} />
        </button>
      </div>

      {/* Current photo or video */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20"
        onClick={(e) => e.stopPropagation()}
      >
        {item.type === "video" ? (
          <video
            key={item.src}
            src={item.src}
            poster={item.poster ?? undefined}
            controls
            autoPlay
            playsInline
            preload="auto"
            aria-label={item.alt}
            className="max-h-full max-w-full rounded-lg bg-black"
          />
        ) : (
          <div className="relative size-full">
            {/* Instant blurred preview while the full photo loads */}
            {!loaded && (
              <Image
                src={item.src}
                alt=""
                aria-hidden="true"
                fill
                sizes="64px"
                className="scale-105 object-contain blur-xl"
              />
            )}
            <Image
              key={item.src}
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 100vw, 1280px"
              quality={75}
              priority
              onLoad={() => setLoadedSrc(item.src)}
              className={cn(
                "object-contain transition-opacity duration-300",
                loaded ? "opacity-100" : "opacity-0",
              )}
            />
            {!loaded && (
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border-4 border-white/20 border-t-white"
              />
            )}
          </div>
        )}

        {/* Load the next/previous photos ahead of time (invisible) */}
        {neighbours
          .filter((m) => m.type === "image")
          .map((m) => (
            <Image
              key={`pre-${m.src}`}
              src={m.src}
              alt=""
              aria-hidden="true"
              width={1280}
              height={853}
              sizes="(max-width: 768px) 100vw, 1280px"
              quality={75}
              loading="eager"
              className="pointer-events-none invisible absolute size-px"
            />
          ))}

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous"
              className={cn(navBtn, "left-2 sm:left-5")}
            >
              <Icon name="chevronLeft" size={24} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next"
              className={cn(navBtn, "right-2 sm:right-5")}
            >
              <Icon name="chevronRight" size={24} />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {count > 1 && (
        <ul
          className="flex gap-2 overflow-x-auto px-5 py-4"
          onClick={(e) => e.stopPropagation()}
        >
          {media.map((m, i) => (
            <li key={m.src} className="shrink-0">
              <button
                type="button"
                onClick={() => onIndexChange(i)}
                aria-label={`Show ${m.type === "video" ? "video" : "photo"} ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "relative block size-16 cursor-pointer overflow-hidden rounded-lg border-2 bg-ink-2",
                  i === index
                    ? "border-accent-soft"
                    : "border-transparent opacity-60 hover:opacity-100",
                )}
              >
                {m.type === "image" || m.poster ? (
                  <Image
                    src={m.type === "image" ? m.src : m.poster}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                ) : null}
                {m.type === "video" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <Icon name="play" size={20} />
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
