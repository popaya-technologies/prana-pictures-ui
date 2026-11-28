import Image from "next/image";
import type { SiteImage } from "@/data/page-images";

export default function NewsHero({ image }: { image: SiteImage }) {
  return (
    <section className="bg-white py-10 md:py-14 lg:py-0">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-5 md:px-8 lg:min-h-[440px] lg:grid-cols-[32%_68%] lg:items-center lg:gap-0 lg:px-0">
        <div className="py-4 lg:px-8">
          <h1 className="font-[family-name:var(--font-cormorant)] text-[48px] leading-[0.96] font-medium md:text-[62px]">
            News from
            <br />
            the journey.
          </h1>
          <div className="mt-6 h-[2px] w-8 bg-[#e69a2d]" />
        </div>

        <div className="relative min-h-[260px] overflow-hidden md:min-h-[360px] lg:h-[390px]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            className={`object-cover ${image.className ?? "object-center"}`}
            sizes="(max-width: 1024px) 100vw, 68vw"
          />
        </div>
      </div>
    </section>
  );
}
