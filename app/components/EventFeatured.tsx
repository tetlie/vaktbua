import type { EventSummary } from "@/sanity/lib/documents";
import Link from "next/link";
import dateFormatter from "@/lib/dateFormatter";
import { PATH_EVENTS } from "@/lib/constants/paths";

type Props = {
  event: EventSummary;
};

const EventFeatured = ({ event }: Props) => {
  return (
    <Link href={`/${PATH_EVENTS}/${event.slug.current}`}>
      <div className="h-full p-5 transition-all ease-in-out bg-black lg:p-10 grow text-gray group">
        <h2 className="type-label text-center">Neste arrangement</h2>
        <div className="mt-5 lg:mt-10">
          <h3 className="type-section text-center group-hover:underline">{event.title}</h3>
          <div className="flex items-center justify-center w-full mt-5 lg:mt-10">
            {event.categories?.filter(Boolean).map((category) => (
              <span
                key={`${event._id}-featured-${category._id}`}
                className="type-tag px-2 py-1 border border-gray tag rounded-3xl"
              >
                {category.title}
              </span>
            ))}
          </div>
        </div>
        <p className="type-meta mt-5 text-center lg:mt-10">{dateFormatter(event.dateTimeStart)}</p>
      </div>
    </Link>
  );
};

export default EventFeatured;
