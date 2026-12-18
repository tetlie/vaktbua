import type { GlobalsQueryResult } from "@/sanity.types";
import ClientSideRoute from "./ClientSideRoute";
import { PATH_EVENTS } from "@/lib/constants/paths";
import Link from "next/link";

type Props = {
  globals: GlobalsQueryResult;
};

const Header = ({ globals }: Props) => {
  const openingHours = globals?.openingHours;
  const ticketUrl = globals?.ticketUrl;

  const openingHoursGreeting = (hoursOfWeek: NonNullable<typeof openingHours>) => {
    const today = new Date();
    const day = today.getDay();

    const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
    const norwegianDays = ["søndag", "mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag"];

    const dayTitle = norwegianDays[day];

    const dayKey = days[day];
    const hours = hoursOfWeek[dayKey as keyof typeof hoursOfWeek];

    const isClosed =
      hours === "" || hours === "Stengt" || hours === "stengt" || hours === undefined;

    const stringStart = `I dag (${dayTitle}) er vi`;
    const stringEnd = isClosed ? "stengt" : ` åpen ${hours}`;
    const string = `${stringStart} ${stringEnd}`;

    return string;
  };

  return (
    <header>
      <div className="flex items-start justify-between w-full">
        <div className="w-1/4">
          <ClientSideRoute route={`/`}>
            <p className="hover:underline text-lg text-left font-normal leading-[0.96em] tracking-tight  lg:text-xl">
              Hjem
            </p>
          </ClientSideRoute>
        </div>
        <div className="px-5 grow">
          <p className="font-serif text-xl font-normal leading-[0.96em] tracking-tighter text-center md:text-3xl lg:text-4xl">
            {openingHours && openingHoursGreeting(openingHours)}
          </p>
        </div>
        <nav className="w-1/4">
          <ul className="lg:flex lg:justify-end lg:space-x-4 space-y-2 lg:space-y-0 text-lg font-normal text-right leading-[0.96em] tracking-tight lg:text-xl">
            <li className="hover:underline">
              <ClientSideRoute route={`/${PATH_EVENTS}`}>Events</ClientSideRoute>
            </li>
            {ticketUrl && (
              <li className="hover:underline">
                <Link href={ticketUrl} target="_blank">
                  Billetter
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
