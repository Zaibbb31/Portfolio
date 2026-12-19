import Link from "next/link";
import ModeSwitch from "./ModeSwitch";

/** Header for the pages that hang off the station: case studies, The Mess, 404. */
export default function PageHeader({ back, label }: { back: string; label: string }) {
  return (
    <header className="border-b-4 border-ink bg-sign">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2.5 sm:px-8">
        <Link href={back} className="font-sign text-lg leading-tight font-bold [font-stretch:85%] underline-offset-4 hover:underline">
          <span aria-hidden="true">← </span>
          {label}
        </Link>
        <ModeSwitch mode={null} />
      </div>
    </header>
  );
}
