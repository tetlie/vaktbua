import EventList from "../components/EventList";
import { homeQuery } from "@/sanity/queries/home";
import { client } from "@/sanity/lib/client";
import EventFeatured from "../components/EventFeatured";
import OpeningHours from "../components/OpeningHours";
import PageTitle from "../components/PageTitle";

import { getGlobals } from "@/sanity/lib/documents";
import { getWeekBounds } from "@/lib/dateFormatter";

export const revalidate = 60;

export default async function Home() {
  const [data, globals] = await Promise.all([
    client.fetch(homeQuery, getWeekBounds()),
    getGlobals(),
  ]);
  const {
    events: { next: nextEvent, currentWeek: currentWeekEvents, nextWeek: nextWeekEvents },
  } = data;

  const eventsToList =
    currentWeekEvents.length > 0
      ? currentWeekEvents
      : nextWeekEvents.length > 0
        ? nextWeekEvents
        : null;

  return (
    <div>
      <PageTitle title={globals?.title || "Vaktbua"} />
      {globals?.description && <p className="type-intro">{globals.description}</p>}
      <section className="mt-section space-y-section">
        {nextEvent && (
          <div className="w-full">
            <EventFeatured event={nextEvent} />
          </div>
        )}
        {eventsToList && (
          <div className="w-full">
            <EventList
              heading={
                currentWeekEvents.length > 0 ? "Denne uken på Vaktbua" : "Neste uke på Vaktbua"
              }
              events={eventsToList}
              seeAll
            />
          </div>
        )}
      </section>
      <section className="type-statement mt-section md:text-center">
        <p>Dele</p>
        <p>Samarbeide</p>
        <p>Delta</p>
      </section>
      <section className="mt-section">
        <div className="w-full">
          {globals?.openingHours && <OpeningHours openingHours={globals.openingHours} />}
        </div>
      </section>
    </div>
  );
}

export const metadata = { alternates: { canonical: "/" } };
