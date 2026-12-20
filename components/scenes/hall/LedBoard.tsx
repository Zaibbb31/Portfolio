import Link from "next/link";
import { EXPERIENCE } from "@/data/experience";
import { ANNOUNCEMENTS, PLATFORMS } from "@/data/station";

/**
 * Red LED display on the concourse wall. Pages are ordinary HTML;
 * Journey.tsx sets data-page on the .journey element and CSS shows the matching one.
 */
export default function LedBoard() {
  const ticker = `${ANNOUNCEMENTS.join("  ***  ")}  ***  `;
  return (
    <div className="led">
      <div className="led-screen">
        {EXPERIENCE.map((job, i) => (
          <article key={job.company} className="led-page" data-led={i}>
            <p className="led-row led-top">
              <span>Experience {i + 1}/{EXPERIENCE.length}</span>
              <span>{job.period}</span>
            </p>
            <h2 className="led-row led-title">{job.company}</h2>
            <p className="led-row led-role">{job.role}</p>
            <div className="led-roll">
              <ul>
                {job.points.map((p) => <li key={p} className="led-row">{p}</li>)}
              </ul>
            </div>
          </article>
        ))}
        <nav className="led-page" data-led={EXPERIENCE.length} aria-label="Platforms">
          <p className="led-row led-top">
            <span>Departures</span>
            <span>Choose a platform</span>
          </p>
          <ul className="led-platforms">
            {PLATFORMS.map((p) => (
              <li key={p.no} className="led-row">
                <Link href={p.href} data-platform={p.no}>
                  <span className="led-no" aria-hidden="true">{p.no}</span>
                  <span className="led-name"><span className="sr-only">Platform {p.no}: </span>{p.name}</span>
                  <span className="led-train">{p.train}</span>
                  <span className="led-status">{p.status}</span>
                  <span className="led-go" aria-hidden="true">GO &gt;</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="led-row led-hint"><span className="keys">Click a platform, or press 1, 2 or 3</span><span className="touch">Tap a platform to go there</span></p>
        </nav>
      </div>
      <div className="led-ticker" aria-hidden="true">
        <span>{ticker}</span>
        <span>{ticker}</span>
      </div>
    </div>
  );
}
