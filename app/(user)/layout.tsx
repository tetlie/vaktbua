import "../../styles/globals.css";
import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";

import { getVenue } from "@/sanity/lib/venue";
import { shareMetadata } from "@/lib/shareMetadata";
import JsonLd from "@/app/components/JsonLd";
import { venueData } from "@/lib/metadata";
import Logo from "../components/Logo";
import BASE_URL from "@/lib/constants/baseUrl";

export async function generateMetadata(): Promise<Metadata> {
  const globals = await getVenue();
  const title = globals?.title || "Vaktbua";
  const { openGraph, twitter } = shareMetadata("/", title, globals?.description, globals?.image);
  return {
    metadataBase: new URL(BASE_URL),
    title: { default: title, template: `%s // ${title}` },
    description: globals?.description,
    openGraph,
    twitter,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const globals = await getVenue();
  return (
    <html lang="nb">
      <body className="flex flex-col justify-between w-screen min-h-screen p-5 mx-auto overflow-x-hidden tracking-tight lg:p-10 bg-gray max-w-7xl">
        <div className="fixed pointer-events-none bottom-12 right-5 lg:right-10 xl:right-36 mix-blend-difference">
          <Logo />
        </div>
        <JsonLd
          data={venueData(
            BASE_URL,
            globals?.title || "Vaktbua",
            globals?.contact?.address,
            globals?.contact?.email,
            globals?.links
          )}
        />
        <Header globals={globals} />
        <main className="flex-grow">{children}</main>
        <Footer globals={globals} />
      </body>
    </html>
  );
}
