import Image from "next/image";

import { CONTENT_PLACEHOLDER_IMAGE } from "@/data/page-images";

type FilmImagePlaceholderProps = {
  title: string;
  showTitle?: boolean;
};

export default function FilmImagePlaceholder({
  title,
}: FilmImagePlaceholderProps) {
  return (
    <Image
      src={CONTENT_PLACEHOLDER_IMAGE}
      alt={`${title} image not uploaded`}
      fill
      className="object-cover"
      sizes="100vw"
    />
  );
}
