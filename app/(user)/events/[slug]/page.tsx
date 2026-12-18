import { shareMetadata } from "@/lib/shareMetadata";
import { groq } from "next-sanity";
import { notFound } from "next/navigation";
import { client } from "@/sanity/lib/client";
import Image from "next/image";
import urlFor from "@/lib/urlFor";
import { PortableText } from "@portabletext/react";
import { RichTextComponents } from "@/app/components/RichTextComponents";
import BASE_URL from "@/lib/constants/baseUrl";
import JsonLd from "@/app/components/JsonLd";
import { getVenue } from "@/sanity/lib/venue";
import { eventData, imageAlt, venueData } from "@/lib/metadata";
import type { Metadata } from "next";
import PageTitle from "@/app/components/PageTitle";
import Link from "next/link";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

const query = groq`*[_type == "event" && slug.current == $slug][0]
    {
      ...,
      categories[]->
    }
  `;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event: Event = await client.fetch(query, { slug });
  if (!event) notFound();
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
  const query = groq`*[_type=="event"]{
    slug
  }`;
  const events: Event[] = await client.fetch(query);
  const paths = events.map((event) => event.slug.current);
  return paths.map((slug) => ({
    slug: slug,
  }));
}

function formatEventTime(date: string) {
  const options: Intl.DateTimeFormatOptions = {
    timeZone: "Europe/Oslo",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };
  return new Date(date).toLocaleDateString("no-NO", options);
}

const Event = async ({ params }: Props) => {
  const { slug } = await params;
  const [event, globals] = await Promise.all([client.fetch<Event>(query, { slug }), getVenue()]);
  if (!event) notFound();
  const venue = venueData(BASE_URL, globals?.title || "Vaktbua", globals?.contact?.address);
  const images = event.image?.asset
    ? [675, 900, 1200].map((height) => urlFor(event.image).size(1200, height).fit("crop").url())
    : undefined;
  return (
    <article>
      <JsonLd data={eventData(BASE_URL, event, venue, images)} />
      <PageTitle title={event.title} />
      <section>
        <div className="mt-5 lg:mt-10">
          <p className="tracking-tight font-normal leading-[0.96em] text-center text-black text-3xl md:text-4xl lg:text-5xl">
            {event.description}
          </p>
        </div>
        {event.ticketUrl && (
          <div className="mt-5 lg:mt-10">
            <Link href={event.ticketUrl} target="_blank">
              <span className="block font-serif text-3xl font-bold tracking-tighter text-center text-black hover:underline md:text-4xl lg:text-5xl">
                Billetter
              </span>
            </Link>
          </div>
        )}
      </section>
      <section className="mt-5 lg:mt-10">
        <div className="flex justify-between text-lg lg:text-xl">
          <div className="flex space-x-2">
            {event.categories.map((category, i, arr) => (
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

          <p className="leading-0">{formatEventTime(event.dateTimeStart)}</p>
        </div>
        <div className="relative w-full mx-auto mt-5 overflow-hidden transition-transform duration-200 ease-out lg:mt-10 aspect-2/3 md:aspect-3/2 rounded-3xl">
          {event.image && (
            <Image
              className="object-cover object-left lg:object-center"
              src={urlFor(event.image).url()}
              alt={imageAlt(event.image, event.title)}
              fill
            />
          )}
        </div>
      </section>
      <section className="pt-5">
        <PortableText value={event.body} components={RichTextComponents} />
      </section>
    </article>
  );
};

export default Event;
