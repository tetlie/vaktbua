import { client } from "@/sanity/lib/client";
import { archiveQuery, archiveRange, pageSize } from "@/sanity/queries/events";
import Link from "next/link";
import { notFound } from "next/navigation";
import EventList from "./EventList";

export default async function EventArchive({ page }: { page: number }) {
  const events = await client.fetch(archiveQuery, archiveRange(page));
  if (!events.length) {
    if (page > 1) notFound();
    return null;
  }

  return (
    <div className="w-full">
      <EventList heading="Tidligere" events={events.slice(0, pageSize)} />
      <nav aria-label="Arrangementsarkiv" className="flex justify-between text-lg lg:text-xl">
        {page > 1 && (
          <Link
            className="mt-5 hover:underline"
            href={page === 2 ? "/events" : `/events/arkiv/${page - 1}`}
          >
            Nyere arrangementer
          </Link>
        )}
        {events.length > pageSize && (
          <Link className="mt-5 ml-auto hover:underline" href={`/events/arkiv/${page + 1}`}>
            Eldre arrangementer
          </Link>
        )}
      </nav>
    </div>
  );
}
