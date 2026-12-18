import assert from "node:assert/strict";
import { test } from "node:test";
import { evaluate, parse } from "groq-js";
import {
  archiveQuery,
  archiveRange,
  pageSize,
  upcomingQuery,
  upcomingSlugsQuery,
} from "../sanity/queries/events.ts";

const timestamp = new Date("2026-12-18T08:00:00Z");
const events = Array.from({ length: 42 }, (_, i) => ({
  _type: "event",
  _id: String(100 + i),
  slug: { current: String(i) },
  dateTimeStart: i === 41 ? timestamp.toISOString() : "2026-10-01T18:00:00Z",
  body: "unused",
}));
const dataset = [...events, { ...events[0], slug: null }];
const read = async (query, params = {}) =>
  (await evaluate(parse(query, { params }), { params, dataset, timestamp })).get();

test("archive handles ties, omits unused fields and shows 20 rows per page", async () => {
  const pages = await Promise.all(
    [1, 2, 3, 4].map((page) => read(archiveQuery, archiveRange(page)))
  );
  assert.deepEqual(
    pages.map((page) => page.length),
    [21, 21, 1, 0]
  );
  const rows = pages.flatMap((page) => page.slice(0, pageSize));
  assert.deepEqual(
    rows.map((row) => row._id),
    events
      .slice(0, 41)
      .reverse()
      .map((row) => row._id)
  );
  assert.equal("body" in rows[0], false);
  assert.ok(rows.every((row) => row.isPast));
  assert.deepEqual(rows[0].categories, []);
});

test("only upcoming events are listed and prebuilt, including the exact start time", async () => {
  assert.deepEqual(await read(upcomingSlugsQuery), [{ slug: "41" }]);
  assert.deepEqual(
    (await read(upcomingQuery)).map((row) => row.slug.current),
    ["41"]
  );
});
