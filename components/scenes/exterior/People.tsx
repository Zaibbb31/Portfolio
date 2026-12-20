import type { CSSProperties } from "react";
import { C, Limb } from "./draw";

/*
  Side-view walkers, facing right, drawn in a 120 x 210 box with feet on y = 204.
  Every joint is a named group that exterior.css swings from the hip, knee or shoulder.
*/
const SKIN = ["#8d5a3a", "#a56c45", "#74472d", "#b57f55"];

interface LegProps { side: "near" | "far"; trouser: string; shoe: string; bare?: string }

function Leg({ side, trouser, shoe, bare }: LegProps) {
  return (
    <g className={`thigh ${side}`}>
      <Limb d="M60 112V156" w={15} c={trouser} />
      <g className={`shin ${side}`}>
        <Limb d="M60 156V194" w={bare ? 8 : 12} c={bare ?? trouser} />
        <path d="M53 192h13q12 4 13 12H53z" fill={shoe} stroke={C.line} strokeWidth="2.5" strokeLinejoin="round" />
      </g>
      {side === "far" && <path d="M60 112V156" stroke="#2c1c16" strokeWidth="15" strokeLinecap="round" opacity=".28" />}
    </g>
  );
}

function Arm({ side, sleeve, skin, children }: { side: "near" | "far"; sleeve: string; skin: string; children?: React.ReactNode }) {
  return (
    <g className={`arm ${side}`}>
      <Limb d="M60 66L57 92 64 116" w={8} c={skin} />
      <Limb d="M60 66L57 88" w={13} c={sleeve} />
      {children}
    </g>
  );
}

function Head({ skin, hair, children }: { skin: string; hair: string; children?: React.ReactNode }) {
  return (
    <g className="head">
      <Limb d="M59 56V44" w={10} c={skin} />
      <path d="M47 30C47 14 74 12 75 28L79 36 75 38C76 48 70 51 63 50 52 50 47 42 47 30Z" fill={skin} stroke={C.line} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M45 34C40 12 72 6 77 24 70 24 66 24 62 25 62 30 60 33 57 33 56 38 53 42 49 43 46 41 45 38 45 34Z" fill={hair} stroke={C.line} strokeWidth="2" strokeLinejoin="round" />
      {children}
    </g>
  );
}

const Torso = ({ c, d = "M46 64Q60 54 73 64L75 114H45Z" }: { c: string; d?: string }) => (
  <path d={d} fill={c} stroke={C.line} strokeWidth="2.8" strokeLinejoin="round" />
);
const ShadeBack = ({ d }: { d: string }) => <path d={d} fill="#2c1c16" opacity=".16" />;

export function OfficeMan() {
  const skin = SKIN[1];
  return (
    <>
      <Arm side="far" sleeve="#7f99ad" skin={skin} />
      <Leg side="far" trouser="#4a4a52" shoe="#2b211c" />
      <Leg side="near" trouser="#5a5a63" shoe="#3a2a20" />
      <Torso c="#a9c0cf" />
      <ShadeBack d="M46 64L45 114H54L53 60Z" />
      <path d="M45 108h30v7H45z" fill="#3a2a20" />
      <Head skin={skin} hair="#2a201c" />
      <Arm side="near" sleeve="#b9cedb" skin={skin}>
        <path d="M44 118h40v28H44z" fill={C.teak} stroke={C.line} strokeWidth="2.5" />
        <path d="M56 118v-6h16v6M44 130h40" fill="none" stroke={C.line} strokeWidth="2.5" />
      </Arm>
    </>
  );
}

export function SareeWoman() {
  const skin = SKIN[3];
  return (
    <g className="short-stride">
      <Leg side="far" trouser="#7c2b45" shoe="#5c3a26" bare={skin} />
      <Leg side="near" trouser="#7c2b45" shoe="#5c3a26" bare={skin} />
      <Arm side="far" sleeve="#d89a3a" skin={skin} />
      <Torso c="#d89a3a" d="M48 64Q60 56 72 64L73 98H47Z" />
      <path d="M46 94H75Q82 140 86 190L38 192Q42 140 46 94Z" fill="#a23a5c" stroke={C.line} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M86 184L38 186V192L86 190ZM62 98Q60 140 56 190M70 98Q72 140 74 189" fill="#e3b04b" stroke="#7c2b45" strokeWidth="2" />
      <path d="M70 60Q78 78 62 96L46 96Q40 130 30 148L18 138Q38 100 48 62Z" fill="#b84a6c" stroke={C.line} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M30 148L18 138 22 132 35 142Z" fill="#e3b04b" />
      <Head skin={skin} hair="#231814">
        <circle cx="43" cy="38" r="8" fill="#231814" stroke={C.line} strokeWidth="2" />
        <path d="M37 33a8 8 0 0 1 8-5" stroke="#fff6dc" strokeWidth="4" strokeLinecap="round" fill="none" />
      </Head>
      <Arm side="near" sleeve="#d89a3a" skin={skin} />
    </g>
  );
}

export function Porter() {
  const skin = SKIN[2];
  return (
    <>
      <Leg side="far" trouser="#d9ccb0" shoe="#4a2f20" />
      <Leg side="near" trouser="#efe4cb" shoe="#5c3a26" />
      <Torso c="#c23a2b" d="M45 64Q60 54 74 64L78 128H42Z" />
      <ShadeBack d="M45 64L42 128H53L53 60Z" />
      <path d="M72 92h10v14H72z" fill="#9c2c20" stroke={C.line} strokeWidth="2" />
      <Head skin={skin} hair="#2a201c">
        <path d="M43 28Q44 10 62 10 80 12 79 26 62 18 43 28Z" fill="#e8dcc0" stroke={C.line} strokeWidth="2.5" />
        <path d="M47 22Q60 12 76 19" stroke="#c23a2b" strokeWidth="3" fill="none" />
      </Head>
      {/* One trunk, one head, no trolley */}
      <g className="load">
        <path d="M18-22h88V10H18z" fill="#7a4a2c" stroke={C.line} strokeWidth="3" />
        <path d="M34-22V10M90-22V10" stroke="#4a2c1a" strokeWidth="5" />
        <path d="M54-22v-6h16v6" fill="none" stroke={C.line} strokeWidth="3" />
        <path d="M62-14h16v11H62z" fill={C.sign} stroke={C.line} strokeWidth="1.5" />
      </g>
      <Limb d="M62 68L86 46 82 12" w={9} c={skin} />
      <Limb d="M62 68L80 52" w={14} c="#d1473a" />
      <path d="M80 34l9 1" stroke={C.sign} strokeWidth="6" />
    </>
  );
}

export function KurtaMan() {
  const skin = SKIN[0];
  return (
    <g className="short-stride">
      <Arm side="far" sleeve="#d8cdb4" skin={skin} />
      <Leg side="far" trouser="#d8cdb4" shoe="#6a4128" />
      <Leg side="near" trouser="#ece2cb" shoe="#6a4128" />
      <Torso c="#f4ecd8" d="M45 64Q60 54 74 64L80 152H40Z" />
      <ShadeBack d="M45 64L40 152H52L53 60Z" />
      <path d="M46 62Q60 56 73 62L74 108H62V72H58V108H45Z" fill="#5d6b48" stroke={C.line} strokeWidth="2.4" />
      <Head skin={skin} hair="#8d857a">
        <path d="M66 41q8 1 9 5-4 5-12 4z" fill="#8d857a" stroke={C.line} strokeWidth="1.6" />
      </Head>
      <Limb d="M60 66L56 90 78 98" w={8} c={skin} />
      <Limb d="M60 66L56 88" w={13} c="#f4ecd8" />
      <path d="M72 84l22 4-5 26-22-5z" fill="#fff6dc" stroke={C.line} strokeWidth="2.2" />
      <path d="M76 91l13 3M75 97l13 3M74 103l12 3" stroke="#8a8072" strokeWidth="2" />
    </g>
  );
}

export function Student() {
  const skin = SKIN[1];
  return (
    <>
      <Arm side="far" sleeve="#2f6c70" skin={skin} />
      <Leg side="far" trouser="#3f5372" shoe="#e8dcc0" />
      <Leg side="near" trouser="#4b6288" shoe="#fff6dc" />
      <Torso c="#3b8286" d="M46 64Q60 54 73 64L79 140H42Z" />
      <path d="M42 134L79 134 79 140H42Z" fill="#e8b04a" stroke={C.line} strokeWidth="1.5" />
      <path d="M70 60L40 106" stroke="#d8cdb4" strokeWidth="5" />
      <path d="M28 100h26v32H28z" fill="#c9703c" stroke={C.line} strokeWidth="2.5" />
      <path d="M28 110h26M34 100v32" stroke="#8a4423" strokeWidth="2" />
      <Head skin={skin} hair="#231814">
        <path className="plait" d="M47 38Q38 60 43 88" stroke="#231814" strokeWidth="8" strokeLinecap="round" fill="none" />
      </Head>
      <Arm side="near" sleeve="#3b8286" skin={skin} />
    </>
  );
}

/** Chai, chai, garam chai. */
export function Hawker() {
  const skin = SKIN[1];
  return (
    <>
      <Arm side="far" sleeve="#c9b48a" skin={skin} />
      <Leg side="far" trouser="#3a4a3f" shoe="#4a2f20" />
      <Leg side="near" trouser="#4e6258" shoe="#5c3a26" />
      <Torso c="#e8dcc0" d="M45 64Q60 54 74 64L76 126H43Z" />
      <path d="M47 62l10 30-6 34h-8z" fill="#c23a2b" stroke={C.line} strokeWidth="2" />
      <Head skin={skin} hair="#2a201c" />
      <path d="M84 112h26l-3 22H87z" fill="#8a5a38" stroke={C.line} strokeWidth="2.4" />
      <path d="M88 112l2-9h6l1 9M98 112l1-9h6l1 9" fill="#f2e6cc" stroke={C.line} strokeWidth="1.8" />
      <Limb d="M60 66L70 94 94 100" w={8} c={skin} />
      <Limb d="M60 66L68 88" w={13} c="#e8dcc0" />
      <path d="M86 112q11-24 22 0" fill="none" stroke={C.line} strokeWidth="2" />
      <path d="M26 152q-4-28 18-28t18 28zM60 142l12-10M34 124q10-16 20 0" fill="#c9c0ac" stroke={C.line} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M30 154h28l-4 7H34z" fill="#f08a2c" stroke={C.line} strokeWidth="2" />
    </>
  );
}

const CAST = { office: OfficeMan, saree: SareeWoman, porter: Porter, kurta: KurtaMan, student: Student, hawker: Hawker };

interface WalkerProps {
  who: keyof typeof CAST;
  /** Where the feet land, in world units. Size follows from it. */
  y: number;
  dir?: 1 | -1;
  /** 0 to 1: how far along the route this person is when the page opens. */
  start: number;
  scale?: number;
}

const SPAN = 2500;
export const heightAt = (y: number) => (y - 640) * 1.18;

/** Someone standing still. */
export function Stander({ who, x, y, dir = 1, scale = 1 }: { who: keyof typeof CAST; x: number; y: number; dir?: 1 | -1; scale?: number }) {
  const Figure = CAST[who];
  const k = (heightAt(y) * scale) / 196;
  return (
    <svg className="prop" viewBox="0 0 120 210" aria-hidden="true" style={{ left: `${x / 16}%`, width: `${(120 * k) / 16}%`, bottom: `${(900 - y - 6 * k) / 9}%`, zIndex: Math.round(y) }}>
      <ellipse cx="60" cy="204" rx="40" ry="5" fill="#3b2418" opacity=".28" />
      <g transform={dir === -1 ? "matrix(-1 0 0 1 120 0)" : undefined}><Figure /></g>
    </svg>
  );
}

export function Walker({ who, y, dir = 1, start, scale = 1 }: WalkerProps) {
  const Figure = CAST[who];
  const h = heightAt(y) * scale;
  const k = h / 196;
  const slow = who === "saree" || who === "kurta";
  const cycle = slow ? 1.25 : 1.1;
  const stride = (slow ? 76 : 132) * k;
  const seconds = (SPAN / stride) * cycle;
  return (
    <svg
      className={`walker ${dir === 1 ? "go-right" : "go-left"}`}
      viewBox="0 0 120 210"
      aria-hidden="true"
      style={{
        width: `${(120 * k) / 16}%`,
        bottom: `${(900 - y - 6 * k) / 9}%`,
        "--travel": `${seconds.toFixed(1)}s`,
        "--delay": `${(-start * seconds).toFixed(1)}s`,
        "--cycle": `${cycle}s`,
        "--at": dir === 1 ? start : 1 - start,
        zIndex: Math.round(y),
      } as CSSProperties}
    >
      <ellipse cx="60" cy="204" rx="40" ry="5" fill="#3b2418" opacity=".28" />
      <g className="bob" transform={dir === -1 ? "matrix(-1 0 0 1 120 0)" : undefined}>
        <g><Figure /></g>
      </g>
    </svg>
  );
}
