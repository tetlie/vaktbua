import Link from "next/link";

type Props = {
  globals: Globals | null;
};

const year = new Intl.DateTimeFormat("nb-NO", { year: "numeric", timeZone: "Europe/Oslo" });

const Footer = ({ globals }: Props) => {
  const email = globals?.contact?.email?.trim();
  const address = globals?.contact?.address;
  return (
    <footer className="pt-5 mt-5 border-t-2 lg:pt-10 lg:mt-10">
      <div className="flex leading-[0.96em] flex-wrap justify-between w-full font-serif text-3xl font-normal md:text-4xl lg:text-5xl">
        {address && <p className="w-full tracking-tighter lg:w-2/5">{address}</p>}
        {email && (
          <Link href={`mailto:${email}`} className="tracking-tighter hover:underline">
            {email}
          </Link>
        )}
      </div>
      <div>
        <p className="mt-5 text-lg lg:mt-10 lg:text-xl">© Vaktbua {year.format(new Date())}</p>
      </div>
    </footer>
  );
};

export default Footer;
