import Link from "next/link";
import PageTitle from "../components/PageTitle";

export default function NotFound() {
  return (
    <div className="md:text-center">
      <PageTitle title="404" />
      <p className="type-body my-5">Vi fant ikke siden du lette etter.</p>
      <Link className="type-label underline" href="/events">
        Se alle arrangementer
      </Link>
    </div>
  );
}
