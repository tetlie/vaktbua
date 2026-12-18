import type { PortableTextComponents } from "@portabletext/react";
import type { BlockContent } from "@/sanity.types";

import Link from "next/link";
import Image from "next/image";
import urlFor from "@/lib/urlFor";
import { contentImageSizes } from "@/lib/contentImageSizes";

import { getImageDimensions } from "@sanity/asset-utils";

type ContentImage = Extract<BlockContent[number], { _type: "image" }>;
const ImageComponent = ({ value }: { value: ContentImage }) => {
  if (!value?.asset?._ref) return null;
  const { width, height } = getImageDimensions(value.asset._ref);
  return (
    <figure>
      <Image
        sizes={contentImageSizes}
        src={urlFor(value).url()}
        alt={value.alt?.trim() ?? ""}
        loading="lazy"
        width={width}
        height={height}
        style={{
          display: "block",
          aspectRatio: width / height,
        }}
      />
    </figure>
  );
};

export const RichTextComponents: PortableTextComponents<BlockContent[number]> = {
  types: {
    image: ({ value }) => (
      <div className="mt-5">
        <ImageComponent value={value} />
      </div>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="ml-5 text-lg leading-snug list-disc lg:mt-10 md:text-xl lg:text-2xl">
        {children}
      </ul>
    ),
    number: ({ children }) => <ol className="list-decimal mt-lg">{children}</ol>,
  },
  block: {
    normal: ({ children }) => (
      <p className="mt-5 text-lg leading-snug lg:mt-10 md:text-xl lg:text-2xl">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="mt-5 tracking-tight font-normal leading-[0.96em] text-black text-3xl md:text-4xl lg:text-5xl">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-5 tracking-tight font-normal leading-[0.96em] text-black text-2xl md:text-3xl lg:text-4xl">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="mt-5 tracking-tight font-normal leading-[0.96em] text-black text-xl md:text-2xl lg:text-3xl">
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="py-5 pl-5 mt-5 text-lg leading-snug border-l-2 border-l-black lg:mt-10 md:text-xl lg:text-2xl">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      if (!value || !value.href) {
        return <span>{children}</span>;
      }
      const rel = !value.href.startsWith("/") ? "noreferrer noopener" : undefined;
      const target = !value.href.startsWith("/") ? "_blank" : "";
      return (
        <Link
          href={value.href}
          rel={rel}
          target={target}
          className="underline decoration-black hover:decoration-transparent"
        >
          {children}
        </Link>
      );
    },
  },
};
