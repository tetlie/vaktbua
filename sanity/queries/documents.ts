import { defineQuery } from "next-sanity";

export const globalsQuery = defineQuery(`*[_type == "globals"][0]{
  title, description, image, ticketUrl, openingHours, contact
}`);

export const eventQuery = defineQuery(`*[_type == "event" && slug.current == $slug][0]{
  title, description, slug, dateTimeStart, body, image, ticketUrl,
  "categories": coalesce(categories[]->{_id, title}, [])[defined(_id)]
}`);

export const pageQuery = defineQuery(`*[_type == "page" && slug.current == $slug][0]{
  title, description, slug, body, image
}`);

export const pageSlugsQuery = defineQuery(`*[_type == "page" && defined(slug.current)]{
  "slug": slug.current
}`);

export const eventSlugsQuery = defineQuery(`*[_type == "event" && defined(slug.current)]{
  "slug": slug.current
}`);
