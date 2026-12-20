import { PLATFORMS } from "@/data/station";
import Skyline from "../exterior/Skyline";
import { GoodsTrain, MailTrain, ProjectTrain } from "./Coaches";
import Life, { BridgeLife } from "./Life";
import { STOPS } from "./route";
import { Bridges, Platforms, Railings, Tracks } from "./Station";
import "./platforms.css";

const TRAINS = [ProjectTrain, MailTrain, GoodsTrain];

/** Everything past the hall: three platforms, their trains, and the footbridges between them. */
export default function PlatformLine() {
  return (
    <div className="line">
      <div className="line-night" aria-hidden="true" />
      <div className="world far" aria-hidden="true">
        <Skyline />
        <Skyline />
        <div className="far-haze" />
      </div>
      <div className="world strip">
        <div className="scenery" aria-hidden="true"><Tracks /></div>
        {TRAINS.map((Train, i) => (
          <section key={i} id={`platform-${i + 1}`} className="halt" aria-labelledby={`platform-${i + 1}-name`} style={{ left: `calc(var(--u) * ${STOPS[i]})` }}>
            <h2 id={`platform-${i + 1}-name`} className="halt-name">Platform {i + 1}: {PLATFORMS[i].name}</h2>
            <div className="platform-train"><Train /></div>
          </section>
        ))}
        <div className="scenery" aria-hidden="true"><Platforms /></div>
        <div className="scenery layer" aria-hidden="true"><Life /></div>
        <div className="scenery" aria-hidden="true"><Bridges /></div>
        <div className="scenery layer" aria-hidden="true"><BridgeLife /></div>
      </div>
    </div>
  );
}

/** Handrails that pass in front of him, and the evening glare that covers the way out of the hall. */
export function PlatformFront() {
  return (
    <>
      <div className="line-front" aria-hidden="true">
        <div className="world strip"><Railings /></div>
      </div>
      <div className="glare" aria-hidden="true" />
    </>
  );
}
