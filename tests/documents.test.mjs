import assert from "node:assert/strict";
import { test } from "node:test";
import { evaluate, parse } from "groq-js";
import { eventQuery, pageQuery, globalsQuery } from "../sanity/queries/documents.ts";

const params = { slug: "eksempel" };
const query = async (source, dataset) => (await evaluate(parse(source), { dataset, params })).get();

test("unknown documents return null", async () => {
  for (const source of [eventQuery, pageQuery, globalsQuery]) {
    assert.equal(await query(source, []), null);
  }
});

test("only resolved categories and projected fields reach the event page", async () => {
  const event = { _type: "event", slug: { current: params.slug }, unused: "omit" };
  assert.deepEqual((await query(eventQuery, [event])).categories, []);
  const category = { _id: "cat", _type: "category", title: "Live", unused: "omit" };
  event.categories = [{ _ref: "cat" }, { _ref: "missing" }];
  const result = await query(eventQuery, [event, category]);
  assert.deepEqual(result.categories, [{ _id: "cat", title: "Live" }]);
  assert.equal("unused" in result, false);
});
