import { defineQuery } from "next-sanity";

export const venueQuery = defineQuery(`*[_type == "globals"][0]{
  title, description, ticketUrl, openingHours, contact, image, "links": soMeLinks[].url
}`);
