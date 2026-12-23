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
      <div role="group" aria-label="Travel class" className="mt-6 flex flex-wrap gap-3">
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
      <ol className="ticket-list">
        {PROJECTS.filter((p) => p.class === active).map((p) => (
          <li key={p.slug} className="ticket-row" data-featured={p.featured || undefined}>
            <p className="ticket-berth">
              <span className="ticket-label">Coach</span>
              <span className="ticket-coach">{p.coach.split(" / ")[0]}</span>
            </p>
            <Image src={p.hero.src} alt="" width={p.hero.width} height={p.hero.height} sizes={p.featured ? "(max-width: 640px) 100vw, 384px" : "(max-width: 640px) 100vw, 224px"} />
            <div>
              {p.featured && <span className="ticket-label">Main project</span>}
              <h3><Link href={`/projects/${p.slug}`}>{p.title}</Link></h3>
              <p className="mt-1.5 max-w-[60ch]">{p.outcome}</p>
              <p className="mt-2"><span className="ticket-label">Via</span><span className="ticket-value">{p.tags.join(" - ")}</span></p>
              {p.note && <p className="mt-2"><span className="ticket-label">Remarks</span><span className="ticket-value as-typed">{p.note}</span></p>}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
