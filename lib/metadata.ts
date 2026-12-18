import { TZDate } from "@date-fns/tz";

export function imageAlt(image: object | null | undefined, fallback: string) {
  return (image && "alt" in image && typeof image.alt === "string" && image.alt.trim()) || fallback;
}

export function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function venueData(
  base: string,
  name: string,
  address?: string,
  email?: string,
  links?: (string | null)[] | null
) {
  return {
    "@context": "https://schema.org",
    "@type": "MusicVenue",
    "@id": `${base}/#venue`,
    url: base,
    name,
    address: address
      ? {
          "@type": "PostalAddress",
          streetAddress: address.replace(/,\s*Kristiansand\s*$/i, ""),
          addressLocality: "Kristiansand",
          addressCountry: "NO",
        }
      : undefined,
    sameAs: links?.filter((link) => link?.startsWith("https://")),
    email: email || undefined,
  };
}

type EventDetails = {
  title: string;
  description?: string | null;
  dateTimeStart: string;
  ticketUrl?: string | null;
  slug: { current: string };
};

export function eventData(
  base: string,
  event: EventDetails,
  venue: ReturnType<typeof venueData>,
  image?: string[]
) {
  const { title, description, dateTimeStart, slug, ticketUrl } = event;
  if (!title || !dateTimeStart || !Number.isFinite(Date.parse(dateTimeStart))) return null;
  const url = `${base}/events/${encodeURIComponent(slug.current)}`;
  const ticket = ticketUrl && URL.canParse(ticketUrl) ? new URL(ticketUrl) : null;

  const directTicket =
    ticket &&
    ["https:", "http:"].includes(ticket.protocol) &&
    /^\/(events?|tickets)\/[^/]+/.test(ticket.pathname);
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    "@id": `${url}#event`,
    url,
    name: title,
    description: description || undefined,
    image,
    startDate: new TZDate(dateTimeStart, "Europe/Oslo").toISOString(),
    location: { "@type": "Place", "@id": venue["@id"], name: venue.name, address: venue.address },
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    offers: directTicket ? { "@type": "Offer", url: ticket.href } : undefined,
  };
}
