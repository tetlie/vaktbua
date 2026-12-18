import { pageSlugsQuery } from "@/sanity/queries/documents";

import { getPage } from "@/sanity/lib/documents";
import { client } from "@/sanity/lib/client";
import Image from "next/image";
import urlFor from "@/lib/urlFor";
import { PortableText } from "@portabletext/react";
import { RichTextComponents } from "@/app/components/RichTextComponents";
import { Metadata } from "next";
import PageTitle from "@/app/components/PageTitle";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug);
  const imageUrl: string = page.image?.asset ? urlFor(page.image).url() : "";
  return {
    title: page.title,
    description: page.description,
    openGraph: {
      images: imageUrl ? [imageUrl] : [],
    },
    alternates: {
      canonical: `/${page.slug.current}`,
    },
  };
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
        <div className="relative w-full mx-auto mt-5 overflow-hidden transition-transform duration-200 ease-out lg:mt-10 aspect-2/3 md:aspect-3/2 rounded-3xl">
          {page.image?.asset && (
            <Image
              className="object-cover object-left lg:object-center"
              src={urlFor(page.image).url()}
              alt={page.title}
              fill
            />
          )}
        </div>
      </section>
      <section className="pt-5">
        <PortableText value={page.body ?? []} components={RichTextComponents} />
      </section>
    </article>
  );
};

export default Page;
