import type {
  Film,
  FilmGallery,
  FilmMedia,
} from "@/data/films";
import { getTrailerEmbedUrl } from "@/lib/trailers";

export type ApiFilmMedia = {
  type?: "image" | "video";
  objectKey?: string;
  videoUrl?: string;
  thumbnailObjectKey?: string;
  alt?: string;
  url: string;
  thumbnailUrl?: string;
};

export type ApiFilmGallery = {
  stills: ApiFilmMedia[];
  bts: ApiFilmMedia[];
  events: ApiFilmMedia[];
};

export type PublicFilm = {
  _id: string;
  updatedAt?: string;
  isFeatured: boolean;
  title: string;
  slug: string;
  descriptionHtml: string;
  shortDescription?: string;
  genres: string[];
  cast?: string;
  directedBy?: string;
  writtenBy?: string;
  musicBy?: string;
  producedBy?: string;
  language?: string;
  basedOn?: string;
  releaseDate?: string;
  runtimeMinutes: number;
  imdbUrl?: string;
  letterboxdUrl?: string;
  trailerUrl?: string;
  poster?: ApiFilmMedia;
  heroImage?: ApiFilmMedia;
  gallery?: ApiFilmGallery;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    metaKeywords?: string[];
  };
};

type FilmsResponse = {
  success: boolean;
  message: string;
  data: PublicFilm[];
};

type FilmResponse = {
  success: boolean;
  message: string;
  data: PublicFilm;
};

function getApiBaseUrl() {
  return (
    process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5001"
  ).replace(/\/+$/, "");
}

export async function getPublicFilms() {
  const response = await fetch(
    `${getApiBaseUrl()}/api/v1/films`,
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(
      `Unable to fetch films (${response.status})`,
    );
  }

  const result = (await response.json()) as FilmsResponse;

  if (!result.success || !Array.isArray(result.data)) {
    throw new Error("The films API returned an invalid response");
  }

  return result.data;
}

export async function getPublicFilmBySlug(slug: string) {
  const response = await fetch(
    `${getApiBaseUrl()}/api/v1/films/${encodeURIComponent(slug)}`,
    {
      cache: "no-store",
    },
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Unable to fetch film ${slug} (${response.status})`,
    );
  }

  const result = (await response.json()) as FilmResponse;

  if (!result.success || !result.data) {
    throw new Error("The film API returned an invalid response");
  }

  return result.data;
}

function mapMedia(media: ApiFilmMedia): FilmMedia {
  const type = media.type ?? "image";
  return {
    type,
    src: media.url,
    ...(type === "video"
      ? { embedUrl: getTrailerEmbedUrl(media.videoUrl ?? media.url) ?? undefined }
      : {}),
    thumbnail: media.thumbnailUrl,
    alt: media.alt,
  };
}

function mapGallery(apiGallery: ApiFilmGallery | undefined): FilmGallery {
  const videoFirst = (items: ApiFilmMedia[]) =>
    [...items].sort((left, right) =>
      left.type === "video" ? -1 : right.type === "video" ? 1 : 0,
    );

  return {
    stills: videoFirst(apiGallery?.stills ?? []).map(mapMedia),
    bts: videoFirst(apiGallery?.bts ?? []).map(mapMedia),
    events: videoFirst(apiGallery?.events ?? []).map(mapMedia),
  };
}

/**
 * Turns a film from the API into what the pages display. Uses only what is
 * saved in the admin panel: nothing is filled in from the built-in copy in
 * src/data/films.ts (that copy is only used when the API is unreachable).
 */
export function getPublicFilmYear(releaseDateValue?: string) {
  if (!releaseDateValue) return "";

  const releaseDate = new Date(releaseDateValue);
  return Number.isNaN(releaseDate.getTime())
    ? ""
    : String(releaseDate.getUTCFullYear());
}

export function mapPublicFilmToDisplayFilm(film: PublicFilm): Film {
  const year = getPublicFilmYear(film.releaseDate);

  return {
    slug: film.slug,
    isFeatured: film.isFeatured,
    title: film.title,
    year,
    type: film.genres.join(" / "),
    duration: `${film.runtimeMinutes} min`,
    // Hero images and posters are independent; never substitute one for the other.
    heroImage: film.heroImage?.url ?? null,
    tagline: film.shortDescription || film.title,
    synopsis: film.shortDescription ?? "",
    synopsisHtml: film.descriptionHtml,
    director: film.directedBy ?? "",
    writer: film.writtenBy ?? "",
    music: film.musicBy ?? "",
    producers: film.producedBy ?? "",
    language: film.language ?? "",
    basedOn: film.basedOn || undefined,
    cast: film.cast || undefined,
    imdbUrl: film.imdbUrl || undefined,
    letterboxdUrl: film.letterboxdUrl || undefined,
    trailerUrl: film.trailerUrl || undefined,
    gallery: mapGallery(film.gallery),
  };
}
