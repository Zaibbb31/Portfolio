import Link from "next/link";
import PageHeader from "@/components/station/PageHeader";

export default function NotFound() {
  return (
    <>
      <PageHeader back="/" label="Back to the station" />
      <main id="content" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <h1 className="text-5xl sm:text-7xl">This train has been cancelled</h1>
        <p className="mt-4 max-w-[50ch] text-lg">
          Error 404. The page you are waiting for does not run on this line. The inconvenience caused is deeply
          regretted.
        </p>
        <Link href="/" className="plate plate-sign mt-8">Return to the station</Link>
      </main>
    </>
  );
}
