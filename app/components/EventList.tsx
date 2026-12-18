import type { EventSummary } from "@/sanity/lib/documents";
import Link from "next/link";
import dateFormatter from "@/lib/dateFormatter";
import { PATH_EVENTS } from "@/lib/constants/paths";

type Props = {
  heading?: string;
  events: EventSummary[];
  seeAll?: boolean;
};

const EventList = ({ heading = "Arrangementer", events, seeAll }: Props) => {
  return (
    <div className="h-full p-5 bg-black lg:p-10 text-gray">
      <h2 className="type-section text-center">{heading}</h2>
      <ul className="mt-5 lg:mt-10">
        {events.map((event) => {
          return (
            <li
              key={event._id}
              className={`${
                event.isPast ? "opacity-60" : ""
              } py-3 md:py-1 transition-all ease-in-out border-b hover:bg-gray hover:text-black border-b-gray group`}
            >
              <Link href={`/${PATH_EVENTS}/${event.slug.current}`}>
                <div className="flex flex-col gap-1.5 md:gap-0 md:flex-row md:justify-between">
                  <h3 className="type-label [overflow-wrap:anywhere] md:truncate">{event.title}</h3>
                  <div className="flex items-center flex-wrap justify-between gap-2 md:flex-nowrap md:gap-4">
                    <div className="flex flex-wrap gap-2">
                      {event.categories?.filter(Boolean).map((category) => (
                        <span
                          key={`${event._id}-${category._id}`}
                          className="type-tag block px-2 py-0.5 border border-gray group-hover:border-black tag rounded-3xl"
                        >
                          {category.title}
                        </span>
                      ))}
                    </div>
                    <p className="type-meta ml-auto text-right whitespace-nowrap">
                      {dateFormatter(event.dateTimeStart)}
                    </p>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      {seeAll && (
        <Link href={`/${PATH_EVENTS}`}>
          <p className="type-label mt-5 text-center hover:underline lg:mt-10">
            Se alle arrangementer
          </p>
        </Link>
      )}
    </div>
  );
};

export default EventList;
