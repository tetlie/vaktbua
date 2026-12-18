import { shareMetadata } from "@/lib/shareMetadata";
import EventArchive from "@/app/components/EventArchive";
import EventFeatured from "@/app/components/EventFeatured";
import EventList from "@/app/components/EventList";
import PageTitle from "@/app/components/PageTitle";
import { client } from "@/sanity/lib/client";
import { upcomingQuery } from "@/sanity/queries/events";

export const revalidate = 60;

export default async function Events() {
  const upcomingEvents = await client.fetch(upcomingQuery);
  const nextEvent = upcomingEvents[0];

  return (
    <div>
      <PageTitle title={"Arrangement"} />
      <section className="items-center w-full h-full mt-5 space-y-5 lg:mt-10 ">
        <div className="w-full">{nextEvent && <EventFeatured event={nextEvent} />}</div>
        <div className="w-full">
          {upcomingEvents.length > 0 && <EventList heading="Kommende" events={upcomingEvents} />}
        </div>
        <EventArchive page={1} />
      </section>
    </div>
  );
}

export const metadata = shareMetadata(
  "/events",
  "Arrangementer",
  "Se kommende konserter, klubbkvelder og tidligere arrangementer på Vaktbua i Kristiansand."
);
