import Link from "next/link";
import { SITE } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-iron text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="max-w-md text-base">{SITE.credits}</p>
        <Link href="/the-mess" className="plate plate-sign self-start">
          Lost &amp; Found: The Mess.
        </Link>
      </div>
    </footer>
  );
}
