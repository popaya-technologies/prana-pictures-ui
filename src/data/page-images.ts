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

export const CONTENT_PLACEHOLDER_IMAGE = "/images/news/placeholder.jpg";

const placeholder = (alt: string): SiteImage => ({
  src: CONTENT_PLACEHOLDER_IMAGE,
  alt,
});

export const defaultPageImages = {
  home: {
    heroSlides: [placeholder("No home hero image has been uploaded")] as SiteImage[],
    about: placeholder("No home about image has been uploaded"),
  },
  about: {
    heroMain: placeholder("No main about hero image has been uploaded"),
    heroLeft: placeholder("No left about hero image has been uploaded"),
    heroRight: placeholder("No right about hero image has been uploaded"),
    cta: placeholder("No about contact image has been uploaded"),
  },
  contact: {
    hero: placeholder("No contact hero image has been uploaded"),
    story: placeholder("No contact story image has been uploaded"),
  },
  filmography: {
    hero: placeholder("No filmography hero image has been uploaded"),
  },
  news: {
    hero: placeholder("No news hero image has been uploaded"),
  },
};

export type PageImages = typeof defaultPageImages;
