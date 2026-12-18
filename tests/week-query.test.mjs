import assert from "node:assert/strict";
import test from "node:test";
import { evaluate, parse } from "groq-js";
import { getWeekBounds } from "../lib/dateFormatter.ts";
import { homeQuery } from "../sanity/queries/home.ts";

test("home query assigns the midnight boundary once and rolls forward next render", async () => {
  const dataset = ["2026-12-20T22:59:59.999Z", "2026-12-20T23:00:00Z"].map((dateTimeStart, i) => ({
    _type: "event",
    _id: String(i),
    slug: { current: String(i) },
    dateTimeStart,
  }));
  const query = parse(homeQuery);
  async function render(timestamp) {
    const result = await evaluate(query, { dataset, params: getWeekBounds(timestamp), timestamp });
    return (await result.get()).events;
  }
  const friday = await render(new Date("2026-12-18T12:00Z"));
  assert.deepEqual(
    friday.currentWeek.map((event) => event._id),
    ["0"]
  );
  assert.deepEqual(
    friday.nextWeek.map((event) => event._id),
    ["1"]
  );
  const monday = await render(new Date("2026-12-20T23:00Z"));
  assert.deepEqual(monday.currentWeek, friday.nextWeek);
  assert.equal(monday.next._id, "1");
});
