import { shareMetadata } from "@/lib/shareMetadata";
import BASE_URL from "@/lib/constants/baseUrl";
import JsonLd from "@/app/components/JsonLd";
import { eventData, imageAlt, venueData } from "@/lib/metadata";
import { formatEventTime } from "@/lib/dateFormatter";
import { upcomingSlugsQuery } from "@/sanity/queries/events";
import { getEvent, getGlobals } from "@/sanity/lib/documents";
import { client } from "@/sanity/lib/client";
import Image from "next/image";
import urlFor from "@/lib/urlFor";
import { contentImageSizes } from "@/lib/contentImageSizes";
import { PortableText } from "@portabletext/react";
import { RichTextComponents } from "@/app/components/RichTextComponents";
import type { Metadata } from "next";
import PageTitle from "@/app/components/PageTitle";
import Link from "next/link";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);
  return shareMetadata(
    `/events/${encodeURIComponent(event.slug.current)}`,
    event.title,
    [formatEventTime(event.dateTimeStart), "Vaktbua, Kristiansand", event.description]
      .filter(Boolean)
      .join(" · "),
    event.image
  );
}

export const revalidate = 60;

export async function generateStaticParams() {
  return client.fetch(upcomingSlugsQuery);
}

const Event = async ({ params }: Props) => {
  const { slug } = await params;
  const [event, globals] = await Promise.all([getEvent(slug), getGlobals()]);
  const venue = venueData(BASE_URL, globals?.title || "Vaktbua", globals?.contact?.address);
  const { image } = event;
  const images = image?.asset
    ? [675, 900, 1200].map((height) => urlFor(image).size(1200, height).fit("crop").url())
    : undefined;
  return (
    <article>
      <JsonLd data={eventData(BASE_URL, event, venue, images)} />
      <PageTitle title={event.title} />
      <section>
        {event.description && <p className="type-intro">{event.description}</p>}
        {event.ticketUrl && (
          <div className="mt-section md:text-center">
            <Link
              href={event.ticketUrl}
              target="_blank"
              className="type-section inline-block underline decoration-[0.05em] underline-offset-[0.12em] hover:decoration-[0.09em]"
            >
              Billetter
            </Link>
          </div>
        )}
      </section>
      <section className="mt-section">
        <div className="type-meta flex flex-col gap-1 md:flex-row md:justify-between md:gap-0">
          <time className="md:order-last" dateTime={event.dateTimeStart}>
            {formatEventTime(event.dateTimeStart)}
          </time>
          <div className="flex flex-wrap gap-x-2 empty:hidden">
            {event.categories?.filter(Boolean).map((category, i, arr) => (
              <span key={category._id}>
                <span>{category.title}</span>
                {i < arr.length - 1 && (
                  <span className="pl-2" key={i}>
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
        {event.image?.asset && (
          <div className="relative w-full mx-auto mt-section overflow-hidden transition-transform duration-200 ease-out aspect-2/3 md:aspect-3/2 rounded-3xl">
            <Image
              className="object-cover object-center"
              sizes={contentImageSizes}
              src={urlFor(event.image).url()}
              alt={imageAlt(event.image, event.title)}
              fill
            />
          </div>
        )}
      </section>
      <section className="article-body type-body mt-section empty:hidden">
        <PortableText value={event.body ?? []} components={RichTextComponents} />
      </section>
    </article>
  );
};

export default Event;
