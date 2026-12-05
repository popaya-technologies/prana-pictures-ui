import type { Metadata } from "next";

export type SeoFields = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
};

export function createMetadata(
  fallbackTitle: string,
  fallbackDescription: string,
  seo?: SeoFields,
): Metadata {
  return {
    title: seo?.metaTitle?.trim() || fallbackTitle,
    description: seo?.metaDescription?.trim() || fallbackDescription,
    ...(seo?.metaKeywords?.length ? { keywords: seo.metaKeywords } : {}),
  };
}
