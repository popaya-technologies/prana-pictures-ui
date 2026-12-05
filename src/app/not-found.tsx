import Link from "next/link";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fbfaf7]">
      <Header />

      <main className="flex flex-1 items-center justify-center px-5 py-20 text-center md:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-[#d88b21]">
            Error 404
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-cormorant)] text-5xl font-semibold text-neutral-900 sm:text-6xl">
            Page not found
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base leading-7 text-neutral-600">
            The page you are looking for does not exist.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex min-h-[52px] items-center justify-center bg-neutral-900 px-8 text-sm font-medium text-white transition-colors hover:bg-[#d88b21]"
          >
            Back to home
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
