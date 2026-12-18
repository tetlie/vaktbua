import { defineQuery } from "next-sanity";

const eventFields = `{
  _id, title, slug, dateTimeStart,
  "categories": coalesce(categories[]->{_id, title}, [])
}`;

export const homeQuery = defineQuery(`{
  "globals": *[_type == "globals"][0]{title, description, openingHours},
  "events": {
    "next": *[_type == "event" && defined(slug.current) &&
      dateTime(dateTimeStart) >= dateTime(now())
    ] | order(dateTimeStart asc, _id asc)[0]${eventFields},
    "currentWeek": *[_type == "event" && defined(slug.current) &&
      dateTime(dateTimeStart) >= dateTime($weekStart) &&
      dateTime(dateTimeStart) < dateTime($nextWeekStart)
    ] | order(dateTimeStart asc, _id asc)${eventFields},
    "nextWeek": *[_type == "event" && defined(slug.current) &&
      dateTime(dateTimeStart) >= dateTime($nextWeekStart) &&
      dateTime(dateTimeStart) < dateTime($followingWeekStart)
    ] | order(dateTimeStart asc, _id asc)${eventFields}
  }
}`);
