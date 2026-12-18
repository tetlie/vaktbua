import type { GlobalsQueryResult } from "@/sanity.types";
import Logo from "./Logo";
import { osloYear } from "@/lib/dateFormatter";
import Link from "next/link";

type Props = {
  globals: GlobalsQueryResult;
};

const Footer = ({ globals }: Props) => {
  const email = globals?.contact?.email?.trim();
  const address = globals?.contact?.address;
  return (
    <footer className="pt-section mt-section border-t-2">
      <div className="type-contact flex flex-wrap justify-between gap-y-2 md:gap-y-0 w-full">
        {address && <p className="w-full lg:w-2/5">{address}</p>}
        {email && (
          <Link href={`mailto:${email}`} className="hover:underline">
            {email}
          </Link>
        )}
      </div>
      <div className="flex items-center justify-between mt-section">
        <p className="type-label">© Vaktbua {osloYear()}</p>
        <div className="pointer-events-none grid size-[min(24vw,7.5rem)] shrink-0 place-items-center mix-blend-difference 2xl:fixed 2xl:bottom-8 2xl:right-1">
          <Logo />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
