import type { PublicInformationPage } from "@/lib/api/information";
import { sanitizeCmsHtml } from "@/lib/sanitize-html";

export default function AdditionalInformation({ pages }: { pages: PublicInformationPage[] }) {
  if (pages.length === 0) return null;

  return (
    <div>
      {pages.map((page, index) => (
        <section
          key={page._id}
          id={page.slug}
          className={index % 2 === 0 ? "bg-[#f4f1ea] py-14 md:py-20" : "bg-white py-14 md:py-20"}
        >
          <div className="mx-auto grid max-w-[1280px] gap-8 px-5 md:px-8 lg:grid-cols-[30%_70%] lg:gap-0">
            <div className="lg:pr-14">
              <h2 className="font-[family-name:var(--font-cormorant)] text-[44px] leading-none font-medium text-neutral-950 md:text-[54px]">
                {page.title}
              </h2>
              <div className="mt-5 h-[2px] w-10 bg-[#e69a2d]" />
            </div>
            <div className="lg:border-l lg:border-neutral-300 lg:pl-14">
              {page.descriptionHtml ? (
                <div
                  className="prose prose-neutral max-w-none text-[16px] leading-7 text-neutral-700"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeCmsHtml(page.descriptionHtml),
                  }}
                />
              ) : (
                <p className="text-[16px] text-neutral-500">Content will appear here after it is added in the admin panel.</p>
              )}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
