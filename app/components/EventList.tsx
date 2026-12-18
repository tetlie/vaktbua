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
      <h2 className="font-serif text-3xl font-bold tracking-tighter text-center md:text-4xl lg:text-5xl">
        {heading}
      </h2>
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
                <div className="flex flex-col gap-1.5 md:gap-0 md:flex-row md:justify-between text-lg lg:text-xl">
                  <h3 className="leading-snug [overflow-wrap:anywhere] md:truncate">
                    {event.title}
                  </h3>
                  <div className="flex items-center flex-wrap justify-between gap-2 text-base md:flex-nowrap md:gap-4 md:text-lg lg:text-xl">
                    <div className="flex flex-wrap gap-2">
                      {event.categories?.filter(Boolean).map((category) => (
                        <span
                          key={`${event._id}-${category._id}`}
                          className="block px-2 py-0.5 text-sm border border-gray group-hover:border-black tag rounded-3xl"
                        >
                          {category.title}
                        </span>
                      ))}
                    </div>
                    <p className="ml-auto leading-snug text-right whitespace-nowrap">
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
          <p className="mt-5 text-lg text-center hover:underline lg:mt-10 lg:text-xl">
            Se alle arrangementer
          </p>
        </Link>
      )}
    </div>
  );
};

export default EventList;
