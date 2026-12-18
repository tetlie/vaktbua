import assert from "node:assert/strict";
import { test } from "node:test";
import { createJiti } from "jiti";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = "fixtures";
process.env.NEXT_PUBLIC_SANITY_DATASET = "test";

const load = createJiti(import.meta.url, {
  jsx: { runtime: "automatic" },
  fsCache: false,
  alias: { "@": process.cwd() },
});
const { client } = load("../sanity/lib/client.ts");
const render = (name, props) =>
  renderToStaticMarkup(createElement(load(`../app/components/${name}.tsx`).default, props));

test("contact labels and recipients come from the same field", () => {
  const globals = { contact: { email: "hello@example.org" } };
  const html = render("Footer", { globals });
  assert.match(html, /href="mailto:hello@example.org"/);
  assert.match(html, />hello@example.org</);
});

test("missing global fields do not leave broken links", () => {
  for (const globals of [null, {}, { contact: {} }]) {
    assert.doesNotMatch(render("Header", { globals }), /Billetter|undefined/);
    assert.doesNotMatch(render("Footer", { globals }), /mailto:|undefined/);
  }
  assert.match(render("OpeningHours", { openingHours: {} }), /Stengt/);
});

const event = {
  _id: "fixture",
  title: "Konsert",
  slug: { current: "konsert" },
  dateTimeStart: "2026-12-18T19:00:00Z",
  categories: null,
};

test("event cards handle missing and unresolved categories", () => {
  for (const categories of [null, [null]]) {
    const item = { ...event, categories };
    assert.match(render("EventFeatured", { event: item }), /Konsert/);
    assert.match(render("EventList", { events: [item] }), /Konsert/);
  }
});

for (const route of ["[slug]", "events/[slug]"]) {
  const page = load(`../app/(user)/${route}/page.tsx`);
  const props = { params: Promise.resolve({ slug: "konsert" }) };

  test(`${route} handles unknown content in metadata and page`, (t) => {
    t.mock.method(client, "fetch", async () => null);
    return Promise.all(
      [page.default, page.generateMetadata].map(async (fn) => {
        await assert.rejects(fn(props), { digest: "NEXT_HTTP_ERROR_FALLBACK;404" });
      })
    );
  });

  test(`${route} renders without optional content`, async (t) => {
    t.mock.method(client, "fetch", async () => event);
    const html = renderToStaticMarkup(await page.default(props));
    assert.match(html, /Konsert/);
    assert.doesNotMatch(html, /<img/);
  });
}

test("copyright follows the Oslo year even when the server uses UTC", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-12-31T22:59:59Z") });
  assert.match(render("Footer", { globals: null }), /© Vaktbua 2026/);
  t.mock.timers.tick(1000);
  assert.match(render("Footer", { globals: null }), /© Vaktbua 2027/);
});

test("event shares use the rendered time and the venue card when no photo exists", async (t) => {
  const route = load("../app/(user)/events/[slug]/page.tsx");
  t.mock.method(client, "fetch", async () => event);
  const props = { params: Promise.resolve({ slug: event.slug.current }) };
  const metadata = await route.generateMetadata(props);
  assert.match(metadata.openGraph.images[0].url, /\/vaktbua\.png$/);
  assert.equal(metadata.twitter.card, "summary_large_image");
  assert.match(metadata.description, /20:00/);
  const html = renderToStaticMarkup(await route.default(props));
  assert.match(html, /20:00:00\.000\+01:00/);
  assert.match(html, /kl\. 20:00/);
});

test("missing globals and an empty program still render the home page", async (t) => {
  const { homeQuery } = load("../sanity/queries/home.ts");
  const route = load("../app/(user)/page.tsx");
  t.mock.method(client, "fetch", async (query) =>
    query === homeQuery ? { events: { next: null, currentWeek: [], nextWeek: [] } } : null
  );
  const html = renderToStaticMarkup(await route.default());
  assert.match(html, /Vaktbua/);
  assert.doesNotMatch(html, /undefined|Åpningstider|Neste arrangement/);
});
