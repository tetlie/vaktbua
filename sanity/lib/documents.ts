import type { UpcomingQueryResult } from "@/sanity.types";
import { notFound } from "next/navigation";
import { cache } from "react";
import { eventQuery, globalsQuery, pageQuery } from "../queries/documents";
import { client } from "./client";

export const getGlobals = cache(() => client.fetch(globalsQuery));

export const getEvent = cache(async (slug: string) => {
  const event = await client.fetch(eventQuery, { slug });
  if (!event) notFound();
  return event;
});

export const getPage = cache(async (slug: string) => {
  const page = await client.fetch(pageQuery, { slug });
  if (!page) notFound();
  return page;
});

export type EventSummary = UpcomingQueryResult[number];
