export type PublicWatchTrailer = {
  _id: string;
  title: string;
  caption?: string;
  trailerUrl: string;
  poster?: { url: string; alt?: string };
};

type WatchTrailersResponse = {
  success: boolean;
  data: PublicWatchTrailer[];
};

function getApiBaseUrl() {
  return (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000").replace(/\/+$/, "");
}

export async function getPublicWatchTrailers() {
  const response = await fetch(`${getApiBaseUrl()}/api/v1/watch-trailers`, { cache: "no-store" });
  if (!response.ok) throw new Error(`Unable to fetch trailers (${response.status})`);

  const result = (await response.json()) as WatchTrailersResponse;
  if (!result.success || !Array.isArray(result.data)) {
    throw new Error("The trailers API returned an invalid response");
  }
  return result.data;
}
