import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/station/PageHeader";
import { MESS } from "@/data/mess";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "The Mess. | Zaib",
  description: "Side work, brand explorations and experiments that never caught their train.",
};

export default function TheMess() {
  return (
    <>
      <PageHeader back="/" label="Back to the station" />
      <main id="content" className="bg-iron text-paper">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <h1 className="text-6xl sm:text-8xl">The Mess.</h1>
          <p className="mt-4 max-w-[54ch] text-lg">
            The station&apos;s Lost &amp; Found: side work, brand explorations and experiments that never caught their
            train. If something here is yours, you have excellent taste.
          </p>
          <div className="mt-12 gap-6 sm:columns-2">
            {MESS.map((m, i) => (
              <figure key={m.src} className="mb-8 break-inside-avoid">
                <Image
                  src={m.src}
                  alt={m.title}
                  width={m.width}
                  height={m.height}
                  sizes="(max-width: 640px) 100vw, 540px"
                  preload={i === 0}
                  className="h-auto w-full"
                />
                {/* Luggage tag */}
                <figcaption className="mt-3 inline-flex items-center gap-2 bg-stone py-1 pr-4 pl-2.5 text-base text-ink [clip-path:polygon(0.8rem_0,100%_0,100%_100%,0.8rem_100%,0_50%)]">
                  <span aria-hidden="true" className="ml-1.5 size-2 rounded-full bg-iron" />
                  {m.title}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-8 text-base text-stone">{SITE.credits}</p>
        </div>
      </main>
    </>
  );
}
