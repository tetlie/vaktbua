import type { MetadataRoute } from "next";
import BASE_URL from "@/lib/constants/baseUrl";
import { client } from "@/sanity/lib/client";
import { sitemapQuery } from "@/sanity/queries/sitemap";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const documents =
    await client.fetch<{ _type: "event" | "page"; slug: string; _updatedAt: string }[]>(
      sitemapQuery
    );

  return [
    { url: BASE_URL },
    { url: `${BASE_URL}/events` },
    ...documents.map(({ _type, slug, _updatedAt }) => ({
      url: `${BASE_URL}/${_type === "event" ? "events/" : ""}${encodeURIComponent(slug)}`,
      lastModified: _updatedAt,
    })),
  ];
}
