import Image from "next/image";

import { PLACEHOLDER_IMAGES } from "@/data/page-images";

type FilmImagePlaceholderProps = {
  title: string;
  showTitle?: boolean;
  variant?: "landscape" | "poster";
};

export default function FilmImagePlaceholder({
  title,
  variant = "landscape",
}: FilmImagePlaceholderProps) {
  return (
    <Image
      src={variant === "poster" ? PLACEHOLDER_IMAGES.filmPoster : PLACEHOLDER_IMAGES.films}
      alt={`${title} image not uploaded`}
      fill
      className="object-cover"
      sizes="100vw"
    />
  );
}
