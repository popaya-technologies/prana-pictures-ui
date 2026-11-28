/**
 * Images shown on the Home, About and Contact pages when nothing has been
 * uploaded for that spot in the admin panel (Page images).
 * Keep the paths and alt text in sync with prana-pictures-admin/src/lib/page-images.ts.
 */
export type SiteImage = {
  src: string;
  alt: string;
  /** Extra classes for cropping (object-position / scale). */
  className?: string;
};

export const PLACEHOLDER_IMAGES = {
  home: "/images/home/placeholder.png",
  about: "/images/about/placeholder.png",
  contact: "/images/contact/placeholder.png",
  films: "/images/films/placeholder.png",
  filmPoster: "/images/films/poster-placeholder.png",
  news: "/images/news/placeholder.jpg",
  sitemap: "/images/sitemap/placeholder.png",
} as const;

const placeholder = (src: string, alt: string): SiteImage => ({
  src,
  alt,
});

export const defaultPageImages = {
  home: {
    heroSlides: [placeholder(PLACEHOLDER_IMAGES.home, "No home hero image has been uploaded")] as SiteImage[],
    about: placeholder(PLACEHOLDER_IMAGES.home, "No home about image has been uploaded"),
  },
  about: {
    heroMain: placeholder(PLACEHOLDER_IMAGES.about, "No main about hero image has been uploaded"),
    heroLeft: placeholder(PLACEHOLDER_IMAGES.about, "No left about hero image has been uploaded"),
    heroRight: placeholder(PLACEHOLDER_IMAGES.about, "No right about hero image has been uploaded"),
    cta: placeholder(PLACEHOLDER_IMAGES.about, "No about contact image has been uploaded"),
  },
  contact: {
    hero: placeholder(PLACEHOLDER_IMAGES.contact, "No contact hero image has been uploaded"),
    story: placeholder(PLACEHOLDER_IMAGES.contact, "No contact story image has been uploaded"),
  },
  filmography: {
    hero: placeholder(PLACEHOLDER_IMAGES.films, "No filmography hero image has been uploaded"),
  },
  news: {
    hero: placeholder(PLACEHOLDER_IMAGES.news, "No news hero image has been uploaded"),
  },
};

export type PageImages = typeof defaultPageImages;
