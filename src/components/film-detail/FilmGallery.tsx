"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import type { Film, FilmMedia } from "@/data/films";

type Props = {
  film: Film;
};

type Tab = "stills" | "bts" | "events";

const tabs: { label: string; value: Tab }[] = [
  { label: "Stills", value: "stills" },
  { label: "BTS", value: "bts" },
  { label: "Events", value: "events" },
];

export default function FilmGallery({ film }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("stills");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      (["bts", "events"] as const).forEach((tab) => {
        film.gallery[tab].slice(0, 5).forEach((item) => {
          const src = item.type === "video" ? item.thumbnail : item.src;
          if (src) new window.Image().src = src;
        });
      });
    }, 500);

    return () => window.clearTimeout(timer);
  }, [film.gallery]);

  const hasGalleryMedia = Object.values(film.gallery).some(
    (items) => items.length > 0,
  );

  if (!hasGalleryMedia) {
    return null;
  }

  const media = film.gallery[activeTab];

  return (
    <section className="bg-white pb-14 md:pb-16">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        {/* HEADING */}
        <div className="mb-7">
          <h2 className="font-[family-name:var(--font-cormorant)] text-[38px] leading-none font-medium md:text-[44px]">
            Gallery
          </h2>

          <div className="mt-4 h-[2px] w-8 bg-[#e69a2d]" />
        </div>

        {/* TABS */}
        <div
          className="mb-8 flex gap-8 overflow-x-auto border-b border-neutral-200"
          role="tablist"
          aria-label={`${film.title} gallery`}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.value;

            return (
              <button
                key={tab.value}
                id={`gallery-tab-${tab.value}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`gallery-panel-${tab.value}`}
                onClick={() => setActiveTab(tab.value)}
                className={`shrink-0 border-b-2 pb-4 text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? "border-[#e69a2d] text-[#d88b21]"
                    : "border-transparent text-neutral-600 hover:text-[#e69a2d]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* MEDIA PANEL */}
        <div
          id={`gallery-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`gallery-tab-${activeTab}`}
          className="overflow-hidden"
        >
          {media.length > 0 ? (
            media.length >= 5 ? (
              <div
                key={activeTab}
                className="animate-[galleryFade_350ms_ease-out]"
              >
                <div className="grid grid-cols-1 gap-3 overflow-hidden lg:aspect-[3/1] lg:grid-cols-2">
                  <MediaCard
                    item={media[0]}
                    className="aspect-[1.5/1] lg:aspect-auto"
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    priority
                  />
                  <div className="grid grid-cols-2 gap-3 lg:grid-rows-2">
                    {media.slice(1, 5).map((item, index) => (
                      <MediaCard
                        key={`${activeTab}-featured-${index}-${item.src}`}
                        item={item}
                        className="aspect-[1.5/1] lg:aspect-auto"
                        sizes="(max-width: 1023px) 50vw, 25vw"
                      />
                    ))}
                  </div>
                </div>

                {media.length > 5 && (
                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {media.slice(5).map((item, index) => (
                      <MediaCard
                        key={`${activeTab}-more-${index}-${item.src}`}
                        item={item}
                        className="aspect-video"
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div
                key={activeTab}
                className="grid animate-[galleryFade_350ms_ease-out] grid-cols-1 gap-4 overflow-hidden md:grid-cols-2 lg:grid-cols-3"
              >
                {media.map((item, index) => (
                  <MediaCard
                    key={`${activeTab}-${index}-${item.src}`}
                    item={item}
                    className="aspect-video"
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    priority={index === 0}
                  />
                ))}
              </div>
            )
          ) : (
            <div className="py-14 text-center text-sm text-neutral-500">
              No media available yet.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function MediaCard({
  item,
  className,
  sizes,
  priority = false,
}: {
  item: FilmMedia;
  className: string;
  sizes: string;
  priority?: boolean;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  if (item.type === "video") {
    if (!isPlaying) {
      return (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Play ${item.alt ?? "film gallery video"}`}
          className={`group relative overflow-hidden bg-black ${className}`}
        >
          {item.thumbnail && (
            <>
              {!isImageLoaded && <LoadingPlaceholder />}
              <Image
                src={item.thumbnail}
                alt={item.alt ?? "Film gallery video thumbnail"}
                fill
                priority={priority}
                unoptimized={item.thumbnail.startsWith(
                  "https://s3.pranapictures.com/",
                )}
                onLoad={() => setIsImageLoaded(true)}
                className={`object-cover transition-[opacity,transform] duration-700 group-hover:scale-105 ${isImageLoaded ? "opacity-100" : "opacity-0"}`}
                sizes={sizes}
              />
            </>
          )}

          <span className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/30" />
          <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/45 text-white shadow-lg backdrop-blur-sm transition-transform group-hover:scale-105">
            <span className="ml-1 block h-0 w-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-white" />
          </span>
        </button>
      );
    }

    return (
      <div className={`relative overflow-hidden bg-black ${className}`}>
        {item.embedUrl ? (
          <iframe
            src={item.embedUrl}
            title={item.alt ?? "Film gallery video"}
            className="h-full w-full border-0"
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <video
            controls
            autoPlay
            preload="metadata"
            poster={item.thumbnail}
            aria-label={item.alt ?? "Film gallery video"}
            className="h-full w-full object-cover"
          >
            <source src={item.src} />

            Your browser does not support the video tag.
          </video>
        )}
      </div>
    );
  }

  return (
    <div className={`group relative overflow-hidden bg-neutral-100 ${className}`}>
      {!isImageLoaded && <LoadingPlaceholder />}
      <Image
        src={item.src}
        alt={item.alt ?? "Film gallery image"}
        fill
        priority={priority}
        unoptimized={item.src.startsWith(
          "https://s3.pranapictures.com/",
        )}
        onLoad={() => setIsImageLoaded(true)}
        className={`object-cover transition-[opacity,transform] duration-700 group-hover:scale-105 ${isImageLoaded ? "opacity-100" : "opacity-0"}`}
        sizes={sizes}
      />
    </div>
  );
}

function LoadingPlaceholder() {
  return (
    <span
      aria-hidden
      className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#f3efe7] via-[#e8e0d2] to-[#f6f3ed]"
    />
  );
}
