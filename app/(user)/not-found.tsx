import Link from "next/link";
import PageTitle from "../components/PageTitle";

export default function NotFound() {
  return (
    <div className="text-center">
      <PageTitle title="404" />
      <p className="my-5 text-xl">Vi fant ikke siden du lette etter.</p>
      <Link className="underline" href="/events">
        Se alle arrangementer
      </Link>
    </div>
  );
}
