import type { Metadata } from "next";
import type { SanityImageSource } from "@sanity/image-url";
import BASE_URL from "./constants/baseUrl";
import { imageAlt } from "./metadata";
import urlFor from "./urlFor";

type ShareImage = Exclude<SanityImageSource, string> & { asset?: unknown };

export function shareMetadata(
  path: string,
  title: string,
  description?: string | null,
  image?: ShareImage | null
): Metadata {
  const url = new URL(path, BASE_URL).href;
  const images = [
    {
      url: image?.asset
        ? urlFor(image).size(1200, 630).fit("crop").format("jpg").quality(85).url()
        : `${BASE_URL}/vaktbua.png`,
      width: 1200,
      height: 630,
      alt: image?.asset ? imageAlt(image, title) : "Vaktbua – konsert og klubbscene i Kristiansand",
    },
  ];
  const card = { title, description: description || undefined, images };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...card, type: "website", url, siteName: "Vaktbua", locale: "nb_NO" },
    twitter: { ...card, card: "summary_large_image" },
  };
}
