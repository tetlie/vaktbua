import { defineQuery } from "next-sanity";

export const sitemapQuery =
  defineQuery(`*[_type in ["event", "page"] && defined(slug.current) && slug.current != ""]{
  _type, "slug": slug.current, _updatedAt
}`);
