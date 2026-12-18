import EventArchive from "@/app/components/EventArchive";
import PageTitle from "@/app/components/PageTitle";
import { archiveRange } from "@/sanity/queries/events";
import { notFound } from "next/navigation";

export const revalidate = 60;

export function generateStaticParams() {
  return [];
}

export default async function Archive({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const number = Number(page);
  if (!/^[1-9]\d*$/.test(page) || number < 2 || !Number.isSafeInteger(archiveRange(number).end)) {
    notFound();
  }

  return (
    <div>
      <PageTitle title="Arrangement" />
      <EventArchive page={number} />
    </div>
  );
}
