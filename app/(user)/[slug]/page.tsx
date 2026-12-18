import { groq } from "next-sanity";

import React from "react";
import { client } from "@/sanity/lib/client";
import Image from "next/image";
import urlFor from "@/lib/urlFor";
import { PortableText } from "@portabletext/react";
import { RichTextComponents } from "@/app/components/RichTextComponents";
import { imageAlt } from "@/lib/metadata";
import type { Metadata } from "next";
import PageTitle from "@/app/components/PageTitle";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

const query = groq`*[_type == "page" && slug.current == $slug][0]
    {
      ...,
    }
  `;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page: Page = await client.fetch(query, { slug });
  const imageUrl: string = page.image?.asset ? urlFor(page.image).url() : "";
  return {
    title: page.title,
    description: page.description,
    openGraph: {
      images: imageUrl ? [{ url: imageUrl, alt: imageAlt(page.image, page.title) }] : [],
    },
    alternates: {
      canonical: `/${page.slug.current}`,
    },
  };
}

export const revalidate = 60;

export async function generateStaticParams() {
  const query = groq`*[_type=="page"]{
    slug
  }`;
  const pages: Page[] = await client.fetch(query);
  const paths = pages.map((page) => page.slug.current);
  return paths.map((slug) => ({
    slug: slug,
  }));
}

const Page = async ({ params }: Props) => {
  const { slug } = await params;
  const page: Page = await client.fetch(query, { slug });
  return (
    <article>
      <PageTitle title={page.title} />
      <section>
        <div className="mt-5 lg:mt-10">
          <p className="tracking-tight font-normal leading-[0.96em] text-center text-black text-3xl md:text-4xl lg:text-5xl">
            {page.description}
          </p>
        </div>
      </section>
      <section>
        <div className="relative w-full mx-auto mt-5 overflow-hidden transition-transform duration-200 ease-out lg:mt-10 aspect-2/3 md:aspect-3/2 rounded-3xl">
          {page.image && (
            <Image
              className="object-cover object-left lg:object-center"
              src={urlFor(page.image).url()}
              alt={imageAlt(page.image, page.title)}
              fill
            />
          )}
        </div>
      </section>
      <section className="pt-5">
        <PortableText value={page.body} components={RichTextComponents} />
      </section>
    </article>
  );
};

export default Page;
