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
      <div className="flex leading-[0.96em] flex-wrap justify-between gap-y-2 md:gap-y-0 w-full font-serif text-[min(7.5vw,1.875rem)] font-normal md:text-4xl lg:text-5xl">
        {address && <p className="w-full tracking-tighter lg:w-2/5">{address}</p>}
        {email && (
          <Link href={`mailto:${email}`} className="tracking-tighter hover:underline">
            {email}
          </Link>
        )}
      </div>
      <div className="flex items-center justify-between mt-5 lg:mt-10">
        <p className="text-lg lg:text-xl">© Vaktbua {osloYear()}</p>
        <div className="pointer-events-none md:fixed md:bottom-12 md:right-5 lg:right-10 xl:right-36 mix-blend-difference">
          <Logo />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
