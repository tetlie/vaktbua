import type { EventSummary } from "@/sanity/lib/documents";
import Link from "next/link";
import EventMeta from "./EventMeta";
import { PATH_EVENTS } from "@/lib/constants/paths";

type Props = {
  event: EventSummary;
};

const EventFeatured = ({ event }: Props) => {
  return (
    <Link
      href={`/${PATH_EVENTS}/${event.slug.current}`}
      className="group flex flex-col gap-3 md:gap-4 bg-black p-5 md:text-center text-gray lg:gap-6 lg:p-10"
    >
      <h2 className="type-meta md:type-label">Neste arrangement</h2>
      <h3 className="type-section [overflow-wrap:anywhere] group-hover:underline">{event.title}</h3>
      <EventMeta event={event} featured />
    </Link>
  );
};

export default EventFeatured;
