import type { GlobalsQueryResult } from "@/sanity.types";
import { todayInOslo } from "@/lib/dateFormatter";

import { PATH_EVENTS } from "@/lib/constants/paths";
import Link from "next/link";

type Props = {
  globals: GlobalsQueryResult;
};

const Header = ({ globals }: Props) => {
  const openingHours = globals?.openingHours;
  const ticketUrl = globals?.ticketUrl;

  const [dayKey, dayTitle] = todayInOslo();
  const hours = openingHours?.[dayKey]?.trim();
  const greeting = !hours || hours.toLowerCase() === "stengt" ? "stengt" : `åpne ${hours}`;

  return (
    <header>
      <div className="flex items-start justify-between w-full">
        <div className="w-1/4">
          <Link href="/">
            <p className="hover:underline text-lg text-left font-normal leading-[0.96em] tracking-tight  lg:text-xl">
              Hjem
            </p>
          </Link>
        </div>
        <div className="px-5 grow">
          <p className="font-serif text-xl font-normal leading-[0.96em] tracking-tighter text-center md:text-3xl lg:text-4xl">
            {openingHours && `I dag (${dayTitle}) er vi ${greeting}`}
          </p>
        </div>
        <nav className="w-1/4">
          <ul className="lg:flex lg:justify-end lg:space-x-4 space-y-2 lg:space-y-0 text-lg font-normal text-right leading-[0.96em] tracking-tight lg:text-xl">
            <li className="hover:underline">
              <Link href={`/${PATH_EVENTS}`}>Events</Link>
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
