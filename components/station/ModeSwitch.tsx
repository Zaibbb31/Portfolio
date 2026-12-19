import Link from "next/link";

const base = "px-3 pt-2 pb-1.5 font-sign text-base leading-tight font-bold [font-stretch:85%]";

/** Passenger Mode is the journey at "/", Express Mode is the plain page at "/express". */
export default function ModeSwitch({ mode }: { mode: "express" | "passenger" | null }) {
  const on = "bg-sign text-ink";
  const off = "text-white hover:bg-white/15";
  return (
    <nav aria-label="Viewing mode" className="flex border-2 border-ink bg-iron">
      <Link href="/" aria-current={mode === "passenger" ? "page" : undefined} className={`${base} ${mode === "passenger" ? on : off}`}>
        Passenger<span className="max-sm:sr-only"> Mode</span>
      </Link>
      <Link href="/express" aria-current={mode === "express" ? "page" : undefined} className={`${base} ${mode === "express" ? on : off}`}>
        Express<span className="max-sm:sr-only"> Mode</span>
      </Link>
    </nav>
  );
}
