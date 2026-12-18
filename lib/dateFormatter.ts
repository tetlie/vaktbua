import { tz } from "@date-fns/tz";
import { addWeeks, startOfISOWeek } from "date-fns";

const timeZone = "Europe/Oslo";
const oslo = tz(timeZone);
const days = [
  ["sunday", "søndag"],
  ["monday", "mandag"],
  ["tuesday", "tirsdag"],
  ["wednesday", "onsdag"],
  ["thursday", "torsdag"],
  ["friday", "fredag"],
  ["saturday", "lørdag"],
] as const;

export function getWeekBounds(now = new Date()) {
  const monday = startOfISOWeek(now, { in: oslo });
  // Use UTC instants for Sanity, but advance by calendar weeks in Oslo across DST.
  const boundary = (weeks: number) => new Date(addWeeks(monday, weeks).getTime()).toISOString();
  return { weekStart: boundary(0), nextWeekStart: boundary(1), followingWeekStart: boundary(2) };
}

export function todayInOslo(now = new Date()) {
  return days[oslo(now).getDay()];
}

const dateOptions = { day: "numeric", month: "long", year: "numeric", timeZone } as const;
const date = new Intl.DateTimeFormat("nb-NO", dateOptions);
const shortDate = new Intl.DateTimeFormat("nb-NO", { ...dateOptions, month: "short" });
const dateTime = new Intl.DateTimeFormat("nb-NO", {
  ...dateOptions,
  hour: "2-digit",
  minute: "2-digit",
});

export default function dateFormatter(value: string | Date, month: "short" | "long" = "long") {
  const parsed = new Date(value);
  const formatter = month === "short" ? shortDate : date;
  return Number.isNaN(parsed.getTime()) ? "" : formatter.format(parsed);
}

export function formatEventTime(value: string) {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? "" : dateTime.format(parsed);
}

export function osloYear(now = new Date()) {
  return oslo(now).getFullYear();
}

export function osloTimestamp(value: string) {
  return oslo(new Date(value)).toISOString();
}
