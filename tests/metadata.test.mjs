import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluate, parse } from "groq-js";
import { imageAlt, eventData, serializeJsonLd, venueData } from "../lib/metadata.ts";
import { sitemapQuery } from "../sanity/queries/sitemap.ts";

const base = "https://example.org";
const event = {
  title: "</script><script>",
  dateTimeStart: "2026-08-28T20:00:00+02:00",
  slug: { current: "live" },
  ticketUrl: "https://example.org/tickets",
};

test("JSON-LD preserves the instant, venue and ticket link without injecting scripts", () => {
  const venue = venueData(base, "Vaktbua", "Kristiansand");
  const data = eventData(base, event);
  assert.equal(data.startDate, "2026-08-28T18:00:00.000Z");
  assert.equal(data.location["@id"], venue["@id"]);
  assert.equal(data.offers.url, event.ticketUrl);
  const json = serializeJsonLd(data);
  assert.equal(json.includes("<"), false);
  assert.equal(JSON.parse(json).name, event.title);
});

test("invalid dates and non-web ticket links are omitted", () => {
  assert.equal(eventData(base, { ...event, dateTimeStart: "" }), null);
  assert.equal(eventData(base, { ...event, ticketUrl: "tel:123" }).offers, undefined);
});

test("prefer authored alt text and use the title for an empty hero caption", () => {
  assert.equal(imageAlt({ alt: "  På scenen " }, "Artist"), "På scenen");
  assert.equal(imageAlt({ alt: " " }, "Artist"), "Artist");
});

test("sitemap includes published page and event slugs but skips missing paths", async () => {
  const dataset = [
    { _type: "page", slug: { current: "om" } },
    { ...event, _type: "event" },
    { _type: "page" },
  ];
  const result = await evaluate(parse(sitemapQuery), { dataset });
  assert.deepEqual(
    (await result.get()).map((doc) => doc.slug),
    ["om", "live"]
  );
});
