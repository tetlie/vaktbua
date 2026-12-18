import type { EventSummary } from "@/sanity/lib/documents";
import Link from "next/link";
import EventMeta from "./EventMeta";
import { PATH_EVENTS } from "@/lib/constants/paths";

type Props = {
  heading?: string;
  events: EventSummary[];
  seeAll?: boolean;
};

const EventList = ({ heading = "Arrangementer", events, seeAll }: Props) => {
  return (
    <div className="h-full p-5 bg-black lg:p-10 text-gray">
      <h2 className="type-section md:text-center">{heading}</h2>
      <ul className="mt-2 md:mt-section">
        {events.map((event) => {
          return (
            <li
              key={event._id}
              className={`${
                event.isPast ? "opacity-60" : ""
              } py-3 md:py-1 transition-all ease-in-out border-b hover:bg-gray hover:text-black border-b-gray`}
            >
              <Link href={`/${PATH_EVENTS}/${event.slug.current}`}>
                <div className="flex flex-col gap-1.5 md:gap-0 md:flex-row md:justify-between">
                  <h3 className="type-label [overflow-wrap:anywhere] md:truncate">{event.title}</h3>
                  <EventMeta event={event} />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      {seeAll && (
        <Link href={`/${PATH_EVENTS}`}>
          <p className="type-label mt-section md:text-center hover:underline">
            Se alle arrangementer
          </p>
        </Link>
      )}
    </div>
  );
};

export default EventList;
