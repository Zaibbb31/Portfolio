import { Prop } from "../exterior/Exterior";
import { Stander, Walker } from "../exterior/People";
import { Dog, Pigeon } from "../exterior/Props";
import { BookStall, Sleeper, Trolley } from "../hall/Hall";
import { Bench, Bins, Crows, Family, FireBuckets, FoodStall, Guard, LetterBox, Parcels, PlatformClock, PlatformFan, Signal, StationBoard, WaterTaps, WeighingMachine } from "./Furniture";
import { BRIDGES, DECK, STOPS } from "./route";

/*
  The people, animals and furniture of each platform. Every set is a 1600-wide box with the halt at x = 800.
  Nothing tall stands between 450 and 1150: that is where the coach being read stops.
  Journey.tsx puts a set to sleep while it is off screen.
*/
interface SetProps { x: number; y?: number; halt?: number; children: React.ReactNode }
function Set({ x, y = 0, halt, children }: SetProps) {
  return (
    <div className="life asleep" data-life={x} data-halt={halt} style={{ left: `calc(var(--u) * ${x - 800})`, top: `calc(var(--u) * ${y})` }}>
      {children}
    </div>
  );
}

const Roof = () => (
  <>
    <Prop x={318} y={196} h={76} box={[150, 80]}><PlatformFan /></Prop>
    <Prop x={1170} y={196} h={76} box={[150, 80]}><PlatformFan /></Prop>
    <Prop x={478} y={224} h={104} box={[100, 130]}><PlatformClock /></Prop>
  </>
);
const Flock = ({ x, y }: { x: number; y: number }) => (
  <Prop x={x} y={y} h={34} box={[190, 44]}>
    <Pigeon x={30} y={26} />
    <Pigeon x={66} y={36} flip d={1.3} />
    <Pigeon x={104} y={24} d={2.1} />
    <Pigeon x={150} y={34} flip d={0.6} />
  </Prop>
);

function PlatformOne() {
  return (
    <Set x={STOPS[0]} halt={0}>
      <Roof />
      <Prop x={226} y={774} h={120} box={[330, 172]}><Bench /></Prop>
      <Prop x={1160} y={768} h={92} box={[220, 130]}><FireBuckets /></Prop>
      <Prop x={1352} y={778} h={74} box={[130, 110]}><Bins /></Prop>
      <Prop x={1490} y={762} h={236} box={[380, 270]}><FoodStall /></Prop>
      <Stander who="office" x={1452} y={776} scale={0.82} />
      <Prop x={1850} y={768} h={156} box={[120, 240]}><WeighingMachine /></Prop>
      <Prop x={1990} y={764} h={268} box={[540, 300]}><StationBoard /></Prop>
      <Prop x={1392} y={752} h={400} box={[70, 430]}><Signal /></Prop>
      <Prop x={1090} y={792} h={58} box={[100, 100]}><Dog /></Prop>
      <Flock x={470} y={842} />
      <Walker who="porter" y={764} dir={-1} start={0.3} scale={0.82} />
      <Walker who="hawker" y={776} start={0.42} scale={0.82} />
      <Walker who="student" y={760} start={0.85} scale={0.82} />
    </Set>
  );
}

function PlatformTwo() {
  return (
    <Set x={STOPS[1]} halt={1}>
      <Roof />
      <Prop x={-620} y={764} h={268} box={[540, 300]}><StationBoard /></Prop>
      <Prop x={-110} y={764} h={166} box={[300, 190]}><WaterTaps /></Prop>
      <Prop x={222} y={780} h={122} box={[300, 170]}><Family /></Prop>
      <Prop x={1392} y={752} h={400} box={[70, 430]}><Signal /></Prop>
      <Prop x={1500} y={762} h={210} box={[260, 216]}><g transform="translate(12 -540)"><BookStall x={0} /></g></Prop>
      <Prop x={1770} y={768} h={112} box={[80, 150]}><LetterBox /></Prop>
      <Prop x={1860} y={774} h={128} box={[320, 170]}><Parcels /></Prop>
      <Flock x={960} y={846} />
      <Walker who="saree" y={766} start={0.36} scale={0.82} />
      <Walker who="hawker" y={776} dir={-1} start={0.5} scale={0.82} />
      <Walker who="kurta" y={758} dir={-1} start={0.8} scale={0.82} />
    </Set>
  );
}

function PlatformThree() {
  return (
    <Set x={STOPS[2]} halt={2}>
      <Roof />
      <Prop x={-560} y={764} h={236} box={[380, 270]}><FoodStall /></Prop>
      <Prop x={-200} y={768} h={156} box={[120, 240]}><WeighingMachine /></Prop>
      <Prop x={-90} y={776} h={120} box={[330, 172]}><Bench /></Prop>
      <Prop x={206} y={782} h={128} box={[320, 170]}><Parcels /></Prop>
      <Prop x={1148} y={784} h={72} box={[320, 132]}><Sleeper /></Prop>
      <Prop x={1362} y={776} h={122} box={[110, 210]}><Guard /></Prop>
      <Prop x={1470} y={764} h={166} box={[300, 190]}><WaterTaps /></Prop>
      <Prop x={1462} y={752} h={400} box={[70, 430]}><Signal /></Prop>
      <Prop x={1790} y={790} h={118} box={[240, 192]}><Trolley /></Prop>
      <Flock x={480} y={842} />
      <Walker who="porter" y={762} start={0.4} scale={0.82} />
      <Walker who="office" y={772} dir={-1} start={0.3} scale={0.82} />
    </Set>
  );
}

/** The deck sits where the ground normally is, so people keep their usual size up here. */
const onBridge = (i: number) => ({ x: (BRIDGES[i].from + BRIDGES[i].to) / 2, y: DECK - 760 });

export default function Life() {
  return (
    <>
      <PlatformOne />
      <PlatformTwo />
      <PlatformThree />
    </>
  );
}

/** Drawn after the bridges themselves. */
export function BridgeLife() {
  return (
    <>
      <Set {...onBridge(0)}>
        <Stander who="kurta" x={596} y={758} scale={1.6} />
        <Stander who="saree" x={880} y={758} dir={-1} scale={1.5} />
        <Prop x={600} y={338} h={30} box={[120, 30]}><Crows /></Prop>
      </Set>
      <Set {...onBridge(1)}>
        <Stander who="student" x={880} y={758} dir={-1} scale={1.55} />
        <Prop x={610} y={762} h={88} box={[100, 100]}><Dog /></Prop>
        <Prop x={890} y={338} h={30} box={[120, 30]}><Crows /></Prop>
      </Set>
    </>
  );
}
