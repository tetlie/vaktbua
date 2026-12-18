import assert from "node:assert/strict";
import test from "node:test";
import dateFormatter, {
  formatEventTime,
  getWeekBounds,
  todayInOslo,
} from "../lib/dateFormatter.ts";

test("Sunday belongs to this week until Monday midnight in Oslo", () => {
  const friday = getWeekBounds(new Date("2026-12-18T12:00Z"));
  const sunday = new Date("2026-12-20T22:59:59.999Z");
  const monday = new Date("2026-12-20T23:00Z");
  assert.deepEqual(getWeekBounds(sunday), friday);
  assert.deepEqual(todayInOslo(sunday), ["sunday", "søndag"]);
  assert.deepEqual(todayInOslo(monday), ["monday", "mandag"]);
  assert.equal(friday.nextWeekStart, monday.toISOString());
  assert.equal(getWeekBounds(monday).weekStart, monday.toISOString());
});

test("the week containing New Year starts in December", () => {
  assert.deepEqual(getWeekBounds(new Date("2027-01-01T12:00Z")), {
    weekStart: "2026-12-27T23:00:00.000Z",
    nextWeekStart: "2027-01-03T23:00:00.000Z",
    followingWeekStart: "2027-01-10T23:00:00.000Z",
  });
});

test("Oslo midnights survive both clock changes", () => {
  const spring = getWeekBounds(new Date("2026-03-29T12:00Z"));
  assert.equal(spring.weekStart, "2026-03-22T23:00:00.000Z");
  assert.equal(spring.nextWeekStart, "2026-03-29T22:00:00.000Z");
  const autumn = getWeekBounds(new Date("2026-10-25T12:00Z"));
  assert.equal(autumn.weekStart, "2026-10-18T22:00:00.000Z");
  assert.equal(autumn.nextWeekStart, "2026-10-25T23:00:00.000Z");
});

test("event dates and times use Oslo regardless of the server zone", () => {
  assert.equal(dateFormatter("2026-06-05T22:30Z"), "6. juni 2026");
  assert.equal(dateFormatter("2026-12-17T23:00Z", "short"), "18. des. 2026");
  assert.match(formatEventTime("2026-12-18T19:00Z"), /20:00/);
  assert.match(formatEventTime("2026-06-05T22:30Z"), /00:30/);
});
