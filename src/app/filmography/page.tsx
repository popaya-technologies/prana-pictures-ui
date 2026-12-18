import type { Metadata } from "next";
import { unstable_rethrow } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FilmographyHero from "@/components/filmography/FilmographyHero";
import FeaturedFilm from "@/components/filmography/FeaturedFilm";
import FilmographyGrid from "@/components/filmography/FilmographyGrid";
import FilmographyCTA from "@/components/filmography/FilmographyCTA";
import {
  getPublicFilms,
  mapPublicFilmToDisplayFilm,
  type PublicFilm,
} from "@/lib/api/films";
import { getPageImages } from "@/lib/api/page-images";

export const metadata: Metadata = {
  title: "Filmography",
  description: "Explore films and original work from Prana Pictures.",
};

export default async function FilmographyPage() {
  let films: PublicFilm[] = [];
  let loadFailed = false;
  const pageImagesPromise = getPageImages();

  try {
    films = await getPublicFilms();
  } catch (error) {
    unstable_rethrow(error);
    loadFailed = true;
    console.error("Unable to load films:", error);
  }

  const featuredApiFilm = films.find((film) => film.isFeatured);

  const featuredFilm = featuredApiFilm
    ? mapPublicFilmToDisplayFilm(featuredApiFilm)
    : undefined;

  const gridFilms = films.filter((film) => !film.isFeatured);
  const pageImages = await pageImagesPromise;

  return (
    <>
      <Header />

      <main>
        <FilmographyHero image={pageImages.filmography.hero} />
        {featuredFilm && <FeaturedFilm film={featuredFilm} />}
        <FilmographyGrid films={gridFilms} loadFailed={loadFailed} />
        <FilmographyCTA />
      </main>

      <Footer />
    </>
  );
}
