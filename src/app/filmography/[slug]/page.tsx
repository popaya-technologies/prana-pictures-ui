import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import FilmHero from "@/components/film-detail/FilmHero";
import FilmOverview from "@/components/film-detail/FilmOverview";
import AwardsStrip from "@/components/home/AwardsStrip";
import FilmGallery from "@/components/film-detail/FilmGallery";
import FilmCredits from "@/components/film-detail/FilmCredits";
import FilmWatch from "@/components/film-detail/FilmWatch";

import {
  getPublicFilmBySlug,
  mapPublicFilmToDisplayFilm,
} from "@/lib/api/films";
import { createMetadata } from "@/lib/seo";

type FilmPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: FilmPageProps): Promise<Metadata> {
  const { slug } = await params;
  const film = await getPublicFilmBySlug(slug);

  if (!film) notFound();

  return createMetadata(
    film.title,
    film.shortDescription || `Learn about ${film.title} by Prana Pictures.`,
    film.seo,
  );
}

export default async function FilmPage({
  params,
}: FilmPageProps) {
  const { slug } = await params;

  const apiFilm = await getPublicFilmBySlug(slug);

  // API answered: show exactly what the admin panel has. A disabled or
  // deleted film comes back as 404 → "page not found".
  const film = apiFilm ? mapPublicFilmToDisplayFilm(apiFilm) : undefined;

  if (!film) {
    notFound();
  }

  return (
    <>
      <Header />

      <main>
        <FilmHero film={film} />

        <FilmOverview film={film} />

        <AwardsStrip plain  />

        <FilmCredits film={film} />
        
        <FilmGallery film={film} />

        <FilmWatch film={film} />

      </main>

      <Footer />
    </>
  );
}
