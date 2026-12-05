import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FeaturedNews from "@/components/news/FeaturedNews";
import NewsCTA from "@/components/news/NewsCTA";
import NewsFeed from "@/components/news/NewsFeed";
import NewsHero from "@/components/news/NewsHero";
import type { NewsStory } from "@/data/news";
import {
  getPublicNews,
  mapPublicNewsToStories,
} from "@/lib/api/news";
import { getPageImages } from "@/lib/api/page-images";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "News",
  description: "Read the latest festival, award and press news from Prana Pictures.",
};

export default async function NewsPage() {
  const pageImagesPromise = getPageImages();
  const apiNews = await getPublicNews();
  const stories: NewsStory[] = mapPublicNewsToStories(apiNews);
  const pageImages = await pageImagesPromise;

  return (
    <>
      <Header />
      <main>
        <NewsHero image={pageImages.news.hero} />
        {stories[0] && <FeaturedNews story={stories[0]} />}
        <NewsFeed stories={stories} />
        <NewsCTA />
      </main>
      <Footer />
    </>
  );
}
