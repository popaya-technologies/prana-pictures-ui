"use client";

import Image from "next/image";
import { Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import FilmImagePlaceholder from "@/components/films/FilmImagePlaceholder";
import type { Film } from "@/data/films";
import { getSafeTrailerUrl, getTrailerEmbedUrl } from "@/lib/trailers";

type ActiveTrailer = {
  title: string;
  embedUrl: string;
};

export default function WatchTrailerGrid({ films }: { films: Film[] }) {
  const [activeTrailer, setActiveTrailer] = useState<ActiveTrailer | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeTrailer) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveTrailer(null);
        window.requestAnimationFrame(() => triggerRef.current?.focus());
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeTrailer]);

  function openTrailer(
    title: string,
    embedUrl: string,
    trigger: HTMLButtonElement,
  ) {
    triggerRef.current = trigger;
    setActiveTrailer({ title, embedUrl });
  }

  function closeTrailer() {
    setActiveTrailer(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }

  return (
    <>
      <div className="mx-auto grid max-w-[1280px] gap-x-8 gap-y-12 md:grid-cols-2">
        {films.map((film) => {
          const trailerUrl = getSafeTrailerUrl(film.trailerUrl);
          const embedUrl = getTrailerEmbedUrl(film.trailerUrl);
          if (!trailerUrl) return null;

          const card = (
            <>
              <div className="relative aspect-video overflow-hidden bg-neutral-900">
                {film.heroImage ? (
                  <Image
                    src={film.heroImage}
                    alt={`${film.title} trailer`}
                    fill
                    unoptimized={film.heroImage.startsWith(
                      "https://s3.pranapictures.com/",
                    )}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <FilmImagePlaceholder title={film.title} />
                )}
                <div className="absolute inset-0 bg-black/30 transition-colors duration-300 group-hover:bg-black/20" />
                <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#d99a2b] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <Play size={23} className="ml-1" fill="currentColor" />
                </span>
              </div>

              <div className="mt-5 flex items-end justify-between gap-5 border-b border-neutral-200 pb-5">
                <div>
                  <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-medium leading-none text-neutral-950 md:text-4xl">
                    {film.title}
                  </h2>
                  <p className="mt-2 text-sm text-neutral-500">
                    {[film.year, film.type].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <span className="shrink-0 text-sm font-medium text-[#b97920]">
                  Watch trailer
                </span>
              </div>
            </>
          );

          return embedUrl ? (
            <button
              key={film.slug}
              type="button"
              onClick={(event) =>
                openTrailer(film.title, embedUrl, event.currentTarget)
              }
              className="group block w-full cursor-pointer text-left"
              aria-label={`Watch the ${film.title} trailer`}
            >
              {card}
            </button>
          ) : (
            <a
              key={film.slug}
              href={trailerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block cursor-pointer"
              aria-label={`Watch the ${film.title} trailer`}
            >
              {card}
            </a>
          );
        })}
      </div>

      {activeTrailer && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2f271d]/35 p-4 backdrop-blur-[4px] md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeTrailer.title} trailer`}
          onClick={closeTrailer}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-[#f4f1ea] p-2 shadow-[0_24px_70px_rgba(65,48,25,0.28)] ring-1 ring-black/5 md:p-3"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="px-3 py-3 pr-12 md:px-4 md:py-3 md:pr-14">
              <p className="truncate font-[family-name:var(--font-cormorant)] text-xl font-medium text-neutral-950 md:text-2xl">
                {activeTrailer.title}
              </p>

              <button
                type="button"
                onClick={closeTrailer}
                autoFocus
                aria-label="Close trailer"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center cursor-pointer text-neutral-700 transition-colors hover:text-[#b97920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e69a2d]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative aspect-video overflow-hidden rounded-xl bg-black shadow-inner">
              <iframe
                src={activeTrailer.embedUrl}
                title={`${activeTrailer.title} trailer`}
                className="absolute inset-0 h-full w-full border-0"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
