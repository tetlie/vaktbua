import dateFormatter from "@/lib/dateFormatter";
import type { EventSummary } from "@/sanity/lib/documents";

type Props = {
  event: EventSummary;
  featured?: boolean;
};

export default function EventMeta({ event, featured }: Props) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${
        featured ? "md:justify-center lg:gap-3" : "md:flex-nowrap md:gap-4"
      }`}
    >
      <time className="type-meta whitespace-nowrap md:order-last" dateTime={event.dateTimeStart}>
        <span className="md:hidden">{dateFormatter(event.dateTimeStart, "short")}</span>
        <span className="hidden md:inline">{dateFormatter(event.dateTimeStart)}</span>
      </time>
      <div className="flex flex-wrap gap-2 empty:hidden">
        {event.categories?.filter(Boolean).map((category) => (
          <span
            key={category._id}
            className="type-tag rounded-3xl border border-current px-2 py-0.5"
          >
            {category.title}
          </span>
        ))}
      </div>
    </div>
  );
}
