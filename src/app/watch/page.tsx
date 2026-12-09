import type { Metadata } from "next";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import WatchTrailerGrid from "@/components/watch/WatchTrailerGrid";
import type { Film } from "@/data/films";
import {
  getPublicFilms,
  mapPublicFilmToDisplayFilm,
} from "@/lib/api/films";

export const metadata: Metadata = {
  title: "Watch Our Work",
  description: "Watch trailers from Prana Pictures.",
};

export const dynamic = "force-dynamic";

export default async function WatchPage() {
  const apiFilms = await getPublicFilms();
  const films: Film[] = apiFilms.map((film) => mapPublicFilmToDisplayFilm(film));
  const filmsWithTrailers = films.filter((film) => film.trailerUrl);

  return (
    <>
      <Header />

      <main>
        <section className="bg-[#f4f1ea] px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-[1280px]">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#b97920]">
              Prana Pictures
            </p>
            <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-cormorant)] text-5xl font-medium leading-[0.95] text-neutral-950 md:text-7xl">
              Watch our work
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-600 md:text-lg">
              Explore the stories, characters and worlds behind our films through
              their official trailers.
            </p>
          </div>
        </section>

        <section className="bg-white px-5 py-14 md:px-8 md:py-20">
          <WatchTrailerGrid films={filmsWithTrailers} />
        </section>
      </main>

      <Footer />
    </>
  );
}
