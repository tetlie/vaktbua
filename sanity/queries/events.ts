import { defineQuery } from "next-sanity";

const upcoming = `_type == "event" && defined(slug.current) &&
  dateTime(dateTimeStart) >= dateTime(now())`;
const fields = `{
  _id, title, slug, dateTimeStart,
  "isPast": dateTime(dateTimeStart) < dateTime(now()),
  "categories": coalesce(categories[]->{_id, title}, [])[defined(_id)]
}`;

export const upcomingSlugsQuery = defineQuery(`*[${upcoming}]{"slug": slug.current}`);

export const upcomingQuery = defineQuery(`*[${upcoming}]
  | order(dateTimeStart asc, _id asc)${fields}`);

export const archiveQuery = defineQuery(`*[_type == "event" && defined(slug.current) &&
  dateTime(dateTimeStart) < dateTime(now())
] | order(dateTimeStart desc, _id desc)[$start...$end]${fields}`);

export const pageSize = 20;

export function archiveRange(page: number) {
  const start = (page - 1) * pageSize;
  // Fetch one extra row to decide whether to show the next link without a count query.
  return { start, end: start + pageSize + 1 };
}
