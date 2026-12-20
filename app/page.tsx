import Link from "next/link";
import Protagonist from "@/components/character/Protagonist";
import ZaibSide from "@/components/character/ZaibSide";
import { ExteriorBackdrop, ExteriorStreet } from "@/components/scenes/exterior/Exterior";
import Hall from "@/components/scenes/hall/Hall";
import Journey from "@/components/scenes/journey/Journey";
import { COACH_COUNTS } from "@/components/scenes/platforms/Coaches";
import PlatformLine, { PlatformFront } from "@/components/scenes/platforms/PlatformLine";
import ModeSwitch from "@/components/station/ModeSwitch";
import { SITE } from "@/data/site";
import "@/components/scenes/journey/journey.css";

export default function Home() {
  return (
    <main id="content">
      <Journey coaches={COACH_COUNTS}>
        <h1 className="sr-only">Zaib&apos;s Portfolio. {SITE.role}.</h1>
        <p className="sr-only">{SITE.tagline}</p>
        <header className="hero-bar">
          <span className="plate plate-sign !min-h-0 !shadow-none">Zaib</span>
          <div className="flex items-center gap-3">
            <Link href="/the-mess" className="plate plate-paper !hidden !min-h-0 !shadow-none sm:!inline-flex">The Mess.</Link>
            <ModeSwitch mode="passenger" />
          </div>
        </header>
        <ExteriorBackdrop />
        <Hall />
        <PlatformLine />
        <ExteriorStreet />
        <div className="world hero-world" aria-hidden="true">
          <Protagonist className="protagonist" />
          <ZaibSide />
        </div>
        <PlatformFront />
        <p className="enter-hint" aria-hidden="true">Scroll to enter ↓</p>
      </Journey>
    </main>
  );
}
