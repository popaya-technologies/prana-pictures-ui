export type PublicInformationPage = {
  _id: string;
  title: string;
  slug: string;
  descriptionHtml?: string;
  secondaryDescriptionHtml?: string;
  sortOrder?: number;
  seo?: {
    metaTitle: string;
    metaDescription?: string;
    metaKeywords?: string[];
  };
};

type InformationResponse = {
  success: boolean;
  message: string;
  data: PublicInformationPage;
};

type InformationListResponse = {
  success: boolean;
  message: string;
  data: PublicInformationPage[];
};

function getApiBaseUrl() {
  return (
    process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"
  ).replace(/\/+$/, "");
}

export async function getPublicInformationBySlug(slug: string) {
  const response = await fetch(
    `${getApiBaseUrl()}/api/v1/information/${encodeURIComponent(slug)}`,
    { cache: "no-store" },
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Unable to fetch information ${slug} (${response.status})`,
    );
  }

  const result = (await response.json()) as InformationResponse;

  if (!result.success || !result.data) {
    throw new Error("The information API returned an invalid response");
  }

  return result.data;
}

export async function getPublicInformationList() {
  const response = await fetch(`${getApiBaseUrl()}/api/v1/information`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Unable to fetch information pages (${response.status})`);
  }

  const result = (await response.json()) as InformationListResponse;
  if (!result.success || !Array.isArray(result.data)) {
    throw new Error("The information API returned an invalid list response");
  }

  return result.data;
}
