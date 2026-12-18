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
            <p className="type-nav text-left hover:underline">Hjem</p>
          </Link>
        </div>
        <div className="px-5 grow">
          <p className="type-greeting text-center">
            {openingHours && `I dag (${dayTitle}) er vi ${greeting}`}
          </p>
        </div>
        <nav className="w-1/4">
          <ul className="type-nav text-right lg:flex lg:justify-end lg:space-x-4 space-y-2 lg:space-y-0">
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
