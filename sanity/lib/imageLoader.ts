import type { ImageLoaderProps } from "next/image";

export default function sanityImageLoader({ src, width, quality = 75 }: ImageLoaderProps) {
  if (!src.startsWith("https://cdn.sanity.io/images/")) return src;

  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality));
  url.searchParams.set("fit", "max");
  url.searchParams.set("auto", "format");
  return url.toString();
}
