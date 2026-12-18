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
    <header className="md:grid md:grid-cols-[1fr_2fr_1fr] md:items-start">
      <nav className="type-nav -mt-2 flex items-center justify-between md:mt-0 md:contents [&_a]:block [&_a]:py-2 md:[&_a]:py-0">
        <Link href="/" className="justify-self-start hover:underline">
          Hjem
        </Link>
        <ul className="flex gap-5 md:col-start-3 md:row-start-1 md:flex-col md:items-end md:gap-2 lg:flex-row lg:justify-end lg:gap-4">
          <li>
            <Link href={`/${PATH_EVENTS}`} className="hover:underline">
              Events
            </Link>
          </li>
          {ticketUrl && (
            <li>
              <Link href={ticketUrl} target="_blank" className="hover:underline">
                Billetter
              </Link>
            </li>
          )}
        </ul>
      </nav>
      {openingHours && (
        <p className="type-meta border-t border-black pt-2 md:type-greeting md:col-start-2 md:row-start-1 md:border-0 md:px-5 md:pt-0 md:text-center">
          I dag ({dayTitle}) er vi {greeting}
        </p>
      )}
    </header>
  );
};

export default Header;
