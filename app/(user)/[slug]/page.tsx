import { shareMetadata } from "@/lib/shareMetadata";
import { imageAlt } from "@/lib/metadata";
import { pageSlugsQuery } from "@/sanity/queries/documents";

import { getPage } from "@/sanity/lib/documents";
import { client } from "@/sanity/lib/client";
import Image from "next/image";
import urlFor from "@/lib/urlFor";
import { contentImageSizes } from "@/lib/contentImageSizes";
import { PortableText } from "@portabletext/react";
import { RichTextComponents } from "@/app/components/RichTextComponents";
import type { Metadata } from "next";
import PageTitle from "@/app/components/PageTitle";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug);
  return shareMetadata(
    `/${encodeURIComponent(page.slug.current)}`,
    page.title,
    page.description || `${page.title} – Vaktbua i Kristiansand`,
    page.image
  );
}

export const revalidate = 60;

export async function generateStaticParams() {
  return client.fetch(pageSlugsQuery);
}

const Page = async ({ params }: Props) => {
  const { slug } = await params;
  const page = await getPage(slug);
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
        {page.image?.asset && (
          <div className="relative w-full mx-auto mt-5 overflow-hidden transition-transform duration-200 ease-out lg:mt-10 aspect-2/3 md:aspect-3/2 rounded-3xl">
            <Image
              className="object-cover object-left lg:object-center"
              sizes={contentImageSizes}
              src={urlFor(page.image).url()}
              alt={imageAlt(page.image, page.title)}
              fill
            />
          </div>
        )}
      </section>
      <section className="pt-5">
        <PortableText value={page.body ?? []} components={RichTextComponents} />
      </section>
    </article>
  );
};

export default Page;
