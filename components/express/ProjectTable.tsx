"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CLASS_LABEL, PROJECTS, type ProjectClass } from "@/data/projects";

const CLASSES = Object.keys(CLASS_LABEL) as ProjectClass[];

export default function ProjectTable() {
  const [active, setActive] = useState<ProjectClass>("case-study");
  return (
    <>
      <div role="group" aria-label="Travel class" className="flex flex-wrap gap-3">
        {CLASSES.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={`plate ${active === c ? "plate-blue" : "plate-paper"}`}
          >
            {CLASS_LABEL[c].berth}: {CLASS_LABEL[c].label}
          </button>
        ))}
      </div>
      <ol className="mt-8 border-t-4 border-ink">
        {PROJECTS.filter((p) => p.class === active).map((p) => (
          <li key={p.slug} className="relative grid gap-x-8 gap-y-5 border-b-2 border-ink py-7 md:grid-cols-[19rem_1fr]">
            <div className="relative aspect-[16/10] overflow-hidden border-2 border-ink bg-stone">
              <Image src={p.hero.src} alt="" fill sizes="(max-width: 768px) 100vw, 304px" className="object-cover" />
            </div>
            <div>
              <p className="board-label text-sm text-oxblood">{p.coach}</p>
              <h3 className="mt-1 text-3xl sm:text-4xl">
                <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 hover:text-ir-blue">
                  {p.title}
                </Link>
              </h3>
              <p className="mt-2 max-w-[60ch]">{p.outcome}</p>
              <p className="mt-2 text-base text-soot">{p.tags.join(" / ")}</p>
              {p.note && <p className="mt-2 text-base font-bold text-oxblood">{p.note}</p>}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
