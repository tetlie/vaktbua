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
    image: ({ value }) => <ImageComponent value={value} />,
  },
  list: {
    bullet: ({ children }) => <ul className="ml-5 list-disc">{children}</ul>,
    number: ({ children }) => <ol className="ml-5 list-decimal">{children}</ol>,
  },
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children }) => <h2 className="type-lead">{children}</h2>,
    h3: ({ children }) => <h3 className="type-subheading">{children}</h3>,
    h4: ({ children }) => <h4 className="type-minor-heading">{children}</h4>,
    blockquote: ({ children }) => (
      <blockquote className="py-2 pl-5 border-l-2 border-l-black">{children}</blockquote>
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
