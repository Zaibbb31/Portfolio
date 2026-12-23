import { HALL_BOARDS } from "@/data/boards";
import { arch, C, range } from "../exterior/draw";
import { Prop } from "../exterior/Exterior";
import { Walker } from "../exterior/People";
import { BoardFace } from "../platforms/Boards";
import { Bins, FireBuckets, WeighingMachine } from "../platforms/Furniture";
import LedBoard from "./LedBoard";
import Train from "./Train";
import "./hall.css";

const DOORS = [
  { x: 440, w: 236 },
  { x: 800, w: 320 },
  { x: 1160, w: 236 },
];
const hole = (d: { x: number; w: number }) => arch(d.x, d.w, 752, 612, d.w > 300 ? 508 : 528);
const HOLES = DOORS.map(hole).join("");
/** The same outline without the sill, for the brick surround. */
const surround = (d: { x: number; w: number }) => hole(d).replace(/Z$/i, "");

/** Platform 1 as seen through the arches: far canopy, evening sky, track. */
function Beyond() {
  return (
    <svg className="world-svg" viewBox="0 0 1600 900">
      <path d="M200 480h1200v280H200z" fill="#f4bd72" />
      <path d="M200 480h1200v70H200z" fill="#f9d596" />
      <path d="M200 690V628h70v-24h60v24h90v-40h40v40h160v-30h80v30h150v-50h50v50h120v-28h90v28h130v-40h60v40h100v62z" fill="#d99a5e" />
      <path d="M200 520h1200v12H200z" fill="#6f5a48" />
      {range(9).map((i) => (
        <path key={i} d={`M${250 + i * 140} 532v158M${226 + i * 140} 532l24 26 24-26`} stroke="#6f5a48" strokeWidth="7" fill="none" />
      ))}
      <path d="M200 552h1200" stroke="#4a3426" strokeWidth="2" />
      <path d="M200 690h1200v70H200z" fill="#5b4a3e" />
      <path d="M200 700h1200M200 712h1200" stroke="#a89a86" strokeWidth="3" />
    </svg>
  );
}

/** Near edge of Platform 1, with the yellow line nobody stands behind. */
function PlatformEdge() {
  return (
    <svg className="world-svg" viewBox="0 0 1600 900">
      <path d="M200 716h1200v44H200z" fill="#b59a78" stroke={C.line} strokeWidth="2.5" />
      <path d="M200 722h1200v7H200z" fill={C.sign} />
      <g stroke={C.line} strokeWidth="2" strokeLinejoin="round">
        <path d="M372 742v-50q2-14 14-14t14 14v50z" fill="#4b6288" />
        <path d="M377 666q0-11 9-11t9 11-9 12-9-12z" fill="#231814" />
        <path d="M404 742v-28h24v28z" fill="#7a4a2c" />
        <path d="M480 742q2-66 14-66t16 66z" fill="#a23a5c" />
        <path d="M486 664q0-11 9-11t9 11-9 13-9-13z" fill="#231814" />
        {/* Guard with the green flag */}
        <path d="M1172 742v-52q2-14 15-14t15 14v52z" fill="#f4ecd8" />
        <path d="M1178 662q0-11 9-11t9 11-9 13-9-13z" fill="#74472d" />
        <path d="M1176 658q0-12 11-12t12 10l5 3h-28z" fill="#f4ecd8" />
        <path d="M1200 690l22-14" strokeWidth="8" strokeLinecap="round" />
        <path d="M1222 682v-38" strokeWidth="3" />
        <path d="M1222 644q14-6 28 2v20q-14-6-28 0z" fill="#1e7a4f" />
      </g>
    </svg>
  );
}

function Counter({ x, title, hindi }: { x: number; title: string; hindi: string }) {
  return (
    <g stroke={C.line} strokeWidth="2.5" strokeLinejoin="round">
      <path d={`M${x} 752V560h128v192z`} fill={C.teak} />
      <path d={`M${x + 12} 606h104v74h-104z`} fill="#2c1c16" />
      <path d={`M${x + 46} 680v-34q2-12 18-12t18 12v34z`} fill="#b79a63" />
      <path d={`M${x + 53} 624q0-13 11-13t11 13-11 15-11-15z`} fill="#8d5a3a" />
      <path d={`M${x + 52} 624q-2-16 12-16t12 16q-6-7-12-7t-12 7z`} fill="#2a201c" stroke="none" />
      {range(7).map((i) => <path key={i} d={`M${x + 24 + i * 13.5} 606v74`} stroke="#c9b68e" strokeWidth="2.5" />)}
      <path d={`M${x + 50} 680v-12q14-12 28 0v12z`} fill="#2c1c16" />
      <path d={`M${x - 6} 680h140v10h-140z`} fill="#a8744a" />
      <path d={`M${x + 14} 702h100v38h-100z`} fill="none" stroke="#8a5a38" />
      <path d={`M${x + 4} 566h120v32h-120z`} fill={C.sign} />
      <g stroke="none" textAnchor="middle" fill="#15120e" style={{ fontFamily: "var(--font-sign)", fontStretch: "84%" }}>
        <text x={x + 64} y="579" fontSize="13" fontWeight="800" lang="hi">{hindi}</text>
        <text x={x + 64} y="594" fontSize="14" fontWeight="700">{title}</text>
      </g>
    </g>
  );
}

const SPINES = ["#a4513a", "#1b3a8c", "#f2e6cc", "#1e7a4f", "#f5b800", "#54407a", "#c9703c", "#3b8286"];

export function BookStall({ x }: { x: number }) {
  return (
    <g stroke={C.line} strokeWidth="2.5" strokeLinejoin="round">
      <path d={`M${x} 752V556h236v196z`} fill="#14503f" />
      <path d={`M${x + 12} 594h212v98h-212z`} fill="#2c1c16" />
      {[0, 1].map((row) =>
        range(19).map((i) => {
          const h = 30 + ((i * 7 + row * 5) % 4) * 3;
          return (
            <path key={`${row}-${i}`} d={`M${(x + 16 + i * 10.8).toFixed(1)} ${638 + row * 50}v-${h}h${8 + (i % 3)}v${h}z`} fill={SPINES[(i * 3 + row * 5) % 8]} strokeWidth="1.3" />
          );
        }),
      )}
      <path d={`M${x + 12} 638h212v5h-212zM${x + 12} 688h212v5h-212z`} fill="#a8744a" strokeWidth="1.6" />
      <path d={`M${x - 8} 692h252v12h-252z`} fill="#a8744a" />
      {range(5).map((i) => <path key={i} d={`M${x + 8 + i * 46} 692v-10h38v10z`} fill={i % 2 ? "#f2e6cc" : "#c23a2b"} strokeWidth="1.6" />)}
      <path d={`M${x - 10} 590l12-38h232l12 38z`} fill="#f2e6cc" />
      <text x={x + 118} y="579" textAnchor="middle" fontSize="20" fontWeight="800" fill="#6b1f24" stroke="none" style={{ fontFamily: "var(--font-sign)", fontStretch: "86%" }}>
        READ MORE, GUESS LESS
      </text>
    </g>
  );
}

function Wall() {
  return (
    <svg className="world-svg" viewBox="0 0 1600 900">
      <path fillRule="evenodd" d={`M-700 752V-900H2300V752z${HOLES}`} fill="#d8bd8a" />
      <path d="M-700 -900H2300V60H-700z" fill="#a98657" opacity=".55" />
      <path d="M-700 690H322V752H-700zM558 690h82v62h-82zM960 690h82v62h-82zM1278 690H2300V752H1278z" fill="#7a2b29" />
      <path d="M-700 690H322M558 690h82M960 690h82M1278 690h1022" stroke={C.stoneLit} strokeWidth="5" />
      <path d="M-700 60H2300" stroke={C.brick} strokeWidth="9" />
      <path d="M-700 52H2300M-700 68H2300" stroke={C.line} strokeWidth="2" />
      {DOORS.map((d) => (
        <g key={d.x} fill="none">
          <path d={surround(d)} stroke={C.brick} strokeWidth="22" />
          <path d={surround(d)} stroke={C.stoneLit} strokeWidth="22" strokeDasharray="16 22" />
        </g>
      ))}
      {[-120, 300, 600, 1000, 1300, 1720].map((x) => (
        <g key={x} stroke={C.line} strokeWidth="2.5">
          <path d={`M${x - 15} 752V68h30v684z`} fill={C.stoneLit} />
          <path d={`M${x + 5} 752V68h10v684z`} fill={C.stoneShade} stroke="none" />
          <path d={`M${x - 24} 752v-26h48v26zM${x - 24} 68h48l-9 20h-30z`} fill={C.stone} />
        </g>
      ))}
      <Counter x={-76} title="TICKETS" hindi="टिकट" />
      <Counter x={110} title="ENQUIRY" hindi="पूछताछ" />
      <BookStall x={1370} />
      {/* Clear of the LED board, which hangs between them */}
      <g transform="translate(-22 424) scale(.5)"><BoardFace board={HALL_BOARDS[0]} /></g>
      <g transform="translate(1400 414) scale(.48)"><BoardFace board={HALL_BOARDS[1]} /></g>
      {/* Platform 1 sign, hung in the middle arch */}
      <g>
        <path d="M724 500v22M876 500v22" stroke={C.line} strokeWidth="5" />
        <path d="M672 520h256v46H672z" fill={C.sign} stroke={C.line} strokeWidth="3" />
        <path d="M678 526h34v34h-34z" fill="#15120e" />
        <g style={{ fontFamily: "var(--font-sign)", fontStretch: "82%" }} fontWeight="800">
          <text x="695" y="554" textAnchor="middle" fontSize="31" fill={C.sign}>1</text>
          <text x="722" y="553" fontSize="25" fill="#15120e">PLATFORM</text>
          <text x="830" y="552" fontSize="19" fill="#15120e" lang="hi">प्लेटफ़ॉर्म</text>
        </g>
      </g>
    </svg>
  );
}

const ROWS = [752, 766, 786, 814, 854, 912, 1000, 1400];

/** Chequered stone floor with light spilling in from the platform. */
function Floor() {
  const at = (i: number, y: number) => (800 + (i * 132 * (y - 640)) / 112).toFixed(0);
  return (
    <svg className="world-svg" viewBox="0 0 1600 900">
      <path d="M-900 752H2500v900H-900z" fill="#b89767" />
      {ROWS.slice(0, -1).map((y, r) => {
        const y2 = ROWS[r + 1];
        const tiles = range(34)
          .map((k) => k - 17)
          .filter((i) => (i + r) % 2 === 0)
          .map((i) => `M${at(i, y)} ${y}L${at(i + 1, y)} ${y}L${at(i + 1, y2)} ${y2}L${at(i, y2)} ${y2}z`);
        return <path key={y} d={tiles.join("")} fill="#8c6a48" />;
      })}
      <path d="M-900 752H2500" stroke={C.line} strokeWidth="3" />
      {DOORS.map((d) => {
        const drift = (d.x - 800) * 1.1;
        return <path key={d.x} d={`M${d.x - d.w / 2} 754h${d.w}L${d.x + drift + d.w * 0.95} 920H${d.x + drift - d.w * 0.95}z`} fill="#ffd48a" opacity=".42" />;
      })}
    </svg>
  );
}

export function Sleeper() {
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <ellipse cx="160" cy="126" rx="152" ry="7" fill="#2c1c16" opacity=".35" stroke="none" />
      <path d="M10 84h300v12H10zM30 96v30M290 96v30" fill="#a8744a" strokeWidth="4" />
      <path d="M14 84V54h62v30z" fill="#1b5a6b" />
      <path d="M36 54v-8h18v8" fill="none" />
      <path d="M70 82q0-28 42-30l110 4q62 2 74 26z" fill="#c9703c" />
      <path d="M120 54q30 10 34 28M180 56q22 10 24 26" fill="none" stroke="#8a4423" strokeWidth="2.5" />
      <path d="M60 58q0-16 18-16t20 16-18 16-20-16z" fill="#8d5a3a" />
      <path d="M58 56q2-18 22-16 10 2 8 8-14 0-18 14-12 2-12-6z" fill="#231814" />
      <path d="M292 82q18-4 18-16l-12-2-10 8z" fill="#8d5a3a" />
    </g>
  );
}

export function Trolley() {
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <ellipse cx="130" cy="186" rx="120" ry="7" fill="#2c1c16" opacity=".35" stroke="none" />
      <path d="M36 146V92h84v54z" fill="#7a4a2c" />
      <path d="M124 146V76h74v70z" fill="#3d5f78" />
      <path d="M48 92V52h96v40z" fill="#8f2f2c" />
      <path d="M152 76V44h52v32z" fill="#b59a5a" />
      <path d="M60 24q36-14 66 0l8 28H52z" fill="#54407a" />
      <path d="M54 92v54M102 92v54M124 100h74M72 52v40M120 52v40M152 58h52" fill="none" strokeWidth="2.5" opacity=".7" />
      <path d="M14 146h214v10H14zM228 150V50" fill="#4a4541" strokeWidth="5" />
      {[58, 184].map((x) => (
        <g key={x}>
          <circle cx={x} cy="170" r="16" fill="#2b2522" />
          <circle cx={x} cy="170" r="5" fill="#c9c0ac" />
        </g>
      ))}
    </g>
  );
}

function Fan({ className }: { className: string }) {
  return (
    <svg className={`fan ${className}`} viewBox="0 0 200 150">
      <path d="M100 0v104" stroke={C.line} strokeWidth="6" />
      <g className="blades">
        <path d="M100 112L4 106v10l96 4zM100 112l96-6v10l-96 4z" fill="#8a5a38" stroke={C.line} strokeWidth="3" strokeLinejoin="round" />
      </g>
      <path d="M82 102h36l-6 20H88z" fill="#e8dcc0" stroke={C.line} strokeWidth="3" />
    </svg>
  );
}

export default function Hall() {
  return (
    <section className="hall" aria-label="Station hall">
      <div className="hall-inner">
        <div className="world" aria-hidden="true">
          <Beyond />
          <Train />
          <PlatformEdge />
          <Wall />
          <Floor />
          <Prop x={268} y={768} h={128} box={[120, 240]}><WeighingMachine /></Prop>
          <Prop x={556} y={766} h={54} box={[130, 110]}><Bins /></Prop>
          <Prop x={953} y={766} h={58} box={[220, 130]}><FireBuckets /></Prop>
          <Walker who="office" y={768} start={0.2} />
          <Walker who="saree" y={772} dir={-1} start={0.75} />
          <Walker who="student" y={780} start={0.82} />
          <Walker who="porter" y={790} dir={-1} start={0.35} />
          <Prop x={200} y={836} h={88} box={[320, 132]}><Sleeper /></Prop>
          <Prop x={1150} y={846} h={150} box={[240, 192]}><Trolley /></Prop>
        </div>
        <div className="rafters" aria-hidden="true">
          <Fan className="a" />
          <Fan className="b" />
          <Fan className="c" />
        </div>
        <div className="hall-light" aria-hidden="true" />
        <LedBoard />
      </div>
    </section>
  );
}
