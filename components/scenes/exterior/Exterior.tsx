import Facade, { Passage } from "./Facade";
import Ground from "./Ground";
import { Walker } from "./People";
import { Branch, ChaiCart, Dog, FlowerSeller, Overhead, Pigeon } from "./Props";
import Skyline from "./Skyline";
import { Ambassador, Auto, Bus, Drive } from "./Vehicles";
import "./exterior.css";

interface PropProps {
  x: number;
  y: number;
  h: number;
  box: [number, number];
  children: React.ReactNode;
}

/** Places a still prop in the world: x is its left edge, y is the ground line, both in world units. */
export function Prop({ x, y, h, box: [w, hb], children }: PropProps) {
  return (
    <svg
      className="prop"
      viewBox={`0 0 ${w} ${hb}`}
      aria-hidden="true"
      style={{ left: `${x / 16}%`, bottom: `${(900 - y) / 9}%`, width: `${((h / hb) * w) / 16}%`, zIndex: Math.round(y) }}
    >
      {children}
    </svg>
  );
}

/**
 * Everything on one plane, scaled together as the camera walks in.
 * `y` is where that plane meets the ground, and therefore how far away it is.
 */
function Plane({ y, children }: { y: number; children: React.ReactNode }) {
  return <div className="plane" data-plane={y}>{children}</div>;
}

/** What stays behind the hall: sky, city and the dark passage. */
export function ExteriorBackdrop() {
  return (
    <div className="world" aria-hidden="true">
      <div className="sun" />
      <Plane y={660}><Skyline /></Plane>
      <Plane y={722}><Passage /></Plane>
    </div>
  );
}

/** What stays in front of it: the building with its open arch, road, traffic and people. */
export function ExteriorStreet() {
  return (
    <>
      <div className="world street" aria-hidden="true">
        <Plane y={722}><Facade /><Ground /></Plane>
        <Plane y={750}>
          <Walker who="kurta" y={748} start={0.36} />
          <Walker who="student" y={750} dir={-1} start={0.3} />
          <Walker who="office" y={746} start={0.68} />
          <Walker who="saree" y={749} dir={-1} start={0.56} />
          <Prop x={1290} y={756} h={206} box={[660, 272]}><Bus /></Prop>
        </Plane>
        <Plane y={785}>
          <Drive box={[270, 190]} y={784} h={160} seconds={17} start={0.34}><Auto /></Drive>
          <Drive box={[430, 172]} y={788} h={158} seconds={31} start={0.82}><Ambassador /></Drive>
          <Drive box={[270, 190]} y={786} h={160} seconds={23} start={0.02}><Auto plate="ZB 10 PX 0008" /></Drive>
        </Plane>
        <Plane y={840}>
          <Drive box={[270, 190]} y={836} h={200} dir={-1} seconds={19} start={0.08}>
            <Auto mirrored passenger={false} plate="ZB 31 UI 2026" />
          </Drive>
          <Walker who="porter" y={842} start={0.3} />
          <Walker who="saree" y={852} dir={-1} start={0.27} />
          <Walker who="office" y={846} dir={-1} start={0.9} />
        </Plane>
        <Plane y={872}>
          <Prop x={1150} y={872} h={318} box={[330, 330]}><ChaiCart /></Prop>
          <Prop x={236} y={872} h={222} box={[260, 250]}><FlowerSeller /></Prop>
          <Prop x={606} y={874} h={84} box={[100, 100]}><Dog /></Prop>
          <Prop x={930} y={888} h={44} box={[190, 44]}>
            <Pigeon x={30} y={26} />
            <Pigeon x={66} y={36} flip d={1.3} />
            <Pigeon x={104} y={24} d={2.1} />
            <Pigeon x={150} y={34} flip d={0.6} />
          </Prop>
        </Plane>
      </div>
      <div className="frame-top" aria-hidden="true">
        <Overhead />
        <Branch />
      </div>
      <div className="dusk" aria-hidden="true" />
    </>
  );
}
