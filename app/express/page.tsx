import type { Metadata } from "next";
import ExpressContent from "@/components/express/ExpressContent";
import Footer from "@/components/station/Footer";
import ModeSwitch from "@/components/station/ModeSwitch";

export const metadata: Metadata = {
  title: "Express Mode | Zaib",
  description: "Zaib's experience, projects, tech stack and contact details on one fast page.",
};

const LINKS = ["Experience", "Projects", "Stack", "Contact"];

export default function ExpressPage() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b-4 border-ink bg-ir-blue text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2.5 sm:px-8">
          <nav aria-label="Sections" className="hidden gap-6 md:flex">
            {LINKS.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="font-sign text-lg font-semibold underline-offset-4 hover:underline focus-visible:outline-white">
                {l}
              </a>
            ))}
          </nav>
          <span className="font-sign text-lg font-bold md:hidden">Zaib</span>
          <ModeSwitch mode="express" />
        </div>
      </header>
      <main id="content" className="ticket-desk">
        <ExpressContent />
      </main>
      <Footer />
    </>
  );
}
