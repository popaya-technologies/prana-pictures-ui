import type { Metadata } from "next";
import { notFound, unstable_rethrow } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SitemapContent from "@/components/sitemap/SitemapContent";
import { getPublicFilms, type PublicFilm } from "@/lib/api/films";

// Change to true whenever the visible /sitemap page is needed again.
const SHOW_SITEMAP_PAGE = false;

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Browse the pages and films available on the Prana Pictures website.",
};

export default async function SitemapPage() {
  if (!SHOW_SITEMAP_PAGE) notFound();

  let films: PublicFilm[] = [];

  try {
    films = await getPublicFilms();
  } catch (error) {
    unstable_rethrow(error);
    console.error("Unable to load films for sitemap:", error);
  }

  return (
    <>
      <Header />
      <main>
        <SitemapContent films={films} />
      </main>
      <Footer />
    </>
  );
}
