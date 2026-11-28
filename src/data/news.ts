export type NewsCategory = "festival" | "award" | "press";

export type NewsStory = {
  slug: string;
  title: string;
  category: NewsCategory;
  categoryLabel: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  quote: string;
  externalUrl?: string;
};
