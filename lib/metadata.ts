export function imageAlt(image: object | null | undefined, fallback: string) {
  return (image && "alt" in image && typeof image.alt === "string" && image.alt.trim()) || fallback;
}

export function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function venueData(base: string, name: string, address?: string, email?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "MusicVenue",
    "@id": `${base}/#venue`,
    url: base,
    name,
    address: address || undefined,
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

export function eventData(base: string, event: EventDetails, image?: string) {
  const { title, description, dateTimeStart, slug, ticketUrl } = event;
  if (!title || !dateTimeStart || !Number.isFinite(Date.parse(dateTimeStart))) return null;
  const url = `${base}/events/${encodeURIComponent(slug.current)}`;
  const ticket = ticketUrl && URL.canParse(ticketUrl) ? new URL(ticketUrl) : null;

  return {
    "@context": "https://schema.org",
    "@type": "Event",
    "@id": `${url}#event`,
    url,
    name: title,
    description: description || undefined,
    image,
    startDate: new Date(dateTimeStart).toISOString(),
    location: { "@id": `${base}/#venue` },
    offers:
      ticket && ["https:", "http:"].includes(ticket.protocol)
        ? { "@type": "Offer", url: ticket.href }
        : undefined,
  };
}
