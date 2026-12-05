import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import NewsArticle from "@/components/news/NewsArticle";
import NewsCTA from "@/components/news/NewsCTA";
import type { NewsStory } from "@/data/news";
import {
  getPublicNews,
  mapPublicNewsToStories,
} from "@/lib/api/news";
import { createMetadata } from "@/lib/seo";

type NewsPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamic = "force-dynamic";

async function getStory(slug: string) {
  const apiNews = await getPublicNews();
  return mapPublicNewsToStories(apiNews).find((item) => item.slug === slug);
}

export async function generateMetadata({
  params,
}: NewsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStory(slug);

  if (!story) notFound();

  return createMetadata(story.title, story.excerpt);
}

export default async function NewsStoryPage({ params }: NewsPageProps) {
  const { slug } = await params;
  const apiNews = await getPublicNews();
  const stories: NewsStory[] = mapPublicNewsToStories(apiNews);

  const story = stories.find((item) => item.slug === slug);

  if (!story) {
    notFound();
  }

  return (
    <>
      <Header />
      <main>
        <NewsArticle story={story} stories={stories} />
        <NewsCTA />
      </main>
      <Footer />
    </>
  );
}
