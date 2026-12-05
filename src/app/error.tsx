"use client";

import Link from "next/link";
import { useEffect } from "react";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unable to load page content:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col bg-[#fbfaf7]">
      <Header />

      <main className="flex flex-1 items-center justify-center px-5 py-20 text-center md:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-[#d88b21]">
            Temporarily unavailable
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-cormorant)] text-5xl font-semibold text-neutral-900 sm:text-6xl">
            We couldn&apos;t load this page
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base leading-7 text-neutral-600">
            Some content could not be loaded. Please try again in a moment.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-[52px] items-center justify-center bg-[#d88b21] px-8 text-sm font-medium text-white transition-colors hover:bg-[#bd7619]"
            >
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex min-h-[52px] items-center justify-center border border-neutral-900 px-8 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
            >
              Back to home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
