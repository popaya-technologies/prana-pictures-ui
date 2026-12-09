export type FilmMedia = {
  type: "image" | "video";
  src: string;
  embedUrl?: string;
  thumbnail?: string;
  alt?: string;
};

export type FilmGallery = {
  stills: FilmMedia[];
  bts: FilmMedia[];
  events: FilmMedia[];
};

export type Film = {
  slug: string;
  isFeatured: boolean;
  title: string;
  year: string;
  type: string;
  duration: string;
  heroImage: string | null;
  tagline: string;
  synopsis: string;
  synopsisHtml?: string;
  director: string;
  writer: string;
  music: string;
  producers: string;
  language: string;
  basedOn?: string;
  cast?: string;
  imdbUrl?: string;
  letterboxdUrl?: string;
  trailerUrl?: string;
  gallery: FilmGallery;
};
