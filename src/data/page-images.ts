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
  home: "/images/home/placeholder.webp",
  about: "/images/about/placeholder.webp",
  contact: "/images/contact/placeholder.webp",
  films: "/images/films/placeholder.webp",
  filmPoster: "/images/films/poster-placeholder.webp",
  news: "/images/news/placeholder.webp",
  sitemap: "/images/sitemap/placeholder.webp",
} as const;

const placeholder = (src: string): SiteImage => ({
  src,
  alt: "",
});

export const defaultPageImages = {
  home: {
    heroSlides: [placeholder(PLACEHOLDER_IMAGES.home)] as SiteImage[],
    about: placeholder(PLACEHOLDER_IMAGES.home),
  },
  about: {
    heroMain: placeholder(PLACEHOLDER_IMAGES.about),
    heroLeft: placeholder(PLACEHOLDER_IMAGES.about),
    heroRight: placeholder(PLACEHOLDER_IMAGES.about),
    cta: placeholder(PLACEHOLDER_IMAGES.about),
  },
  contact: {
    hero: placeholder(PLACEHOLDER_IMAGES.contact),
    story: placeholder(PLACEHOLDER_IMAGES.contact),
    email: "inquiries@pranapictures.com",
    phone: "+91 98312 81789",
  },
  filmography: {
    hero: placeholder(PLACEHOLDER_IMAGES.films),
  },
  news: {
    hero: placeholder(PLACEHOLDER_IMAGES.news),
  },
};

export type PageImages = typeof defaultPageImages;
