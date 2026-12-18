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
    <footer className="pt-5 mt-5 border-t-2 lg:pt-10 lg:mt-10">
      <div className="type-contact flex flex-wrap justify-between gap-y-2 md:gap-y-0 w-full">
        {address && <p className="w-full lg:w-2/5">{address}</p>}
        {email && (
          <Link href={`mailto:${email}`} className="hover:underline">
            {email}
          </Link>
        )}
      </div>
      <div className="flex items-center justify-between mt-5 lg:mt-10">
        <p className="type-label">© Vaktbua {osloYear()}</p>
        <div className="pointer-events-none md:fixed md:bottom-12 md:right-5 lg:right-10 xl:right-36 mix-blend-difference">
          <Logo />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
