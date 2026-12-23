import { BRIDGE_NOTICES, FLOOR_LINES, POST_NOTICES } from "@/data/boards";
import { PLATFORMS } from "@/data/station";
import { arch, C, range } from "../exterior/draw";
import { Hoardings } from "./Boards";
import { Paan, StationBoard } from "./Furniture";
import { BRIDGES, DECK, HALL_FLIGHT, LANDING, RISE, STOPS, TREAD, type Flight } from "./route";

const LEFT = -1600;
const RIGHT = STOPS[2] + 2000;
const WIDE = RIGHT - LEFT;
const IRON = "#2f5a50";
const IRON_DARK = "#1f3f38";
const sign = { fontFamily: "var(--font-sign)", fontStretch: "84%" };

/** Electric masts and wires. */
function Overhead() {
  const masts = range(Math.floor(WIDE / 620)).map((i) => LEFT + 300 + i * 620);
  const droppers = masts.flatMap((x) => range(5).map((n) => {
    const t = (n + 1) / 6;
    return `M${x + 620 * t} ${22 + 140 * t * (1 - t)}V118`;
  }));
  return (
    <g fill="none" strokeLinecap="round">
      <path d={masts.map((x) => `M${x} 22Q${x + 310} 92 ${x + 620} 22`).join("")} stroke="#4a3426" strokeWidth="3" />
      <path d={droppers.join("")} stroke="#4a3426" strokeWidth="1.6" />
      <path d={`M${LEFT} 118h${WIDE}`} stroke="#4a3426" strokeWidth="3.5" />
      {masts.map((x) => (
        <g key={x} stroke="#6b5646">
          <path d={`M${x - 12} 650V-20M${x + 12} 650V-20`} strokeWidth="6" />
          <path d={`M${x - 12} 640${range(16).map((n) => `L${x + (n % 2 ? -12 : 12)} ${600 - n * 40}`).join("")}`} strokeWidth="3" />
          <path d={`M${x + 12} 20H${x + 88}M${x + 12} 112L${x + 88} 24`} strokeWidth="6" />
          <path d={`M${x + 34} 20h26M${x + 34} 88l20-24`} stroke="#8a3b24" strokeWidth="13" strokeDasharray="4 3" strokeLinecap="butt" />
          <path d={`M${x - 24} 470h48v32h-48z`} fill="#f2e6cc" stroke={C.line} strokeWidth="2" />
          <text x={x} y="492" textAnchor="middle" fontSize="16" fontWeight="800" fill="#c23a2b" stroke="none" style={sign}>25 kV</text>
        </g>
      ))}
    </g>
  );
}

/** Passengers on the platform opposite, too far off for faces. */
const CROWD = ["#8c4a3a", "#4f6473", "#a2783c", "#6d5574", "#5f7358", "#93604a"];
function FarCrowd({ x }: { x: number }) {
  return (
    <g>
      {range(22).map((i) => {
        const px = x - 800 + i * 74 + ((i * 37) % 31);
        const h = 58 + ((i * 13) % 14);
        return (
          <g key={i} opacity=".85">
            <path d={`M${px} 618v-${h - 20}q1-12 11-12t11 12v${h - 20}z`} fill={CROWD[(i * 5) % 6]} />
            <path d={`M${px + 4} ${618 - h + 2}q0-9 7-9t7 9-7 10-7-10z`} fill="#4d3226" />
            {i % 4 === 1 && <path d={`M${px + 26} 618v-18h18v18z`} fill="#6a4128" />}
          </g>
        );
      })}
      {/* In full view until the train pulls in, and again once it has gone */}
      <g transform={`translate(${x - 150} 438) scale(.62)`}><StationBoard /></g>
    </g>
  );
}

/** Behind the trains: the platform opposite and the track. */
export function Tracks() {
  return (
    <svg className="world-svg" viewBox="0 0 1600 900">
      <defs>
        <pattern id="ballast" width="46" height="60" y="650" patternUnits="userSpaceOnUse">
          <path d="M0 0h46v60H0z" fill="#5b4a3e" />
          <path d="M6 4h20l3 50H3z" fill="#463729" />
          <path d="M33 8l6-3 4 5-5 4zM31 26l5-4 6 4-4 5zM36 44l6-2 2 6-7 2zM32 55l6-3 3 5zM1 18l4-2v6zM0 40l4-3 1 6z" fill="#8a7766" />
          <path d="M30 16l4-1 1 4zM40 34l4 1-2 4zM30 37l4 2-3 3z" fill="#3f3128" />
        </pattern>
      </defs>
      {STOPS.map((x) => (
        <g key={x}>
          <path d={`M${x - 860} 500h1720l-40 26h-1640z`} fill="#8f7357" />
          {range(9).map((i) => <path key={i} d={`M${x - 760 + i * 190} 526v96M${x - 790 + i * 190} 526l30 28 30-28`} stroke="#8f7357" strokeWidth="9" fill="none" />)}
        </g>
      ))}
      <Overhead />
      <Hoardings />
      {STOPS.map((x) => <FarCrowd key={x} x={x} />)}
      <path d={`M${LEFT} 616h${WIDE}v34h-${WIDE}z`} fill="#b08d66" />
      <path d={`M${LEFT} 616h${WIDE}`} stroke="#d9b98a" strokeWidth="5" />
      <path d={`M${LEFT} 650h${WIDE}v60h-${WIDE}z`} fill="url(#ballast)" />
      {STOPS.map((x) => <path key={x} d={`M${x - 700} 656l12-5 5 6zM${x + 480} 700l14-4 3 6zM${x + 730} 654h14l-3 8h-9zM${x + 1200} 698l10-8 8 7z`} fill="#e8dcc0" />)}
      <path d={`M${LEFT} 662h${WIDE}M${LEFT} 682h${WIDE}`} stroke="#2c1c16" strokeWidth="7" />
      <path d={`M${LEFT} 660h${WIDE}M${LEFT} 680h${WIDE}`} stroke="#b9ab96" strokeWidth="4" />
    </svg>
  );
}

function Ground() {
  return (
    <g>
      <path d={`M${LEFT} 690h${WIDE}v700h-${WIDE}z`} fill="#c4a273" />
      <path d={`M${LEFT} 690h${WIDE}v14h-${WIDE}z`} fill="#e3cfa4" />
      <defs>
        <pattern id="tactile" width="24" height="18" y="708" patternUnits="userSpaceOnUse">
          <path d="M0 0h24v18H0z" fill={C.sign} />
          <path d="M0 0v18" stroke="#b98a10" strokeWidth="1.5" />
          <path d="M5 5h4M15 5h4M5 13h4M15 13h4" stroke="#b98a10" strokeWidth="4" strokeLinecap="round" />
        </pattern>
        <pattern id="slabs" width="172" height="194" y="752" patternUnits="userSpaceOnUse">
          <path d="M40 0l-6 44M126 0l-6 44M86 44l-10 62M172 44l-10 62M44 106l-16 88M130 106l-16 88" stroke="#a98657" strokeWidth="2.5" fill="none" />
          <path d="M62 18l14 3M140 76l18-3M20 84l10 4M92 150l22 5" stroke="#a98657" strokeWidth="2" />
        </pattern>
      </defs>
      <path d={`M${LEFT} 708h${WIDE}v18h-${WIDE}z`} fill="url(#tactile)" />
      <path d={`M${LEFT} 752h${WIDE}v194h-${WIDE}z`} fill="url(#slabs)" />
      <path d={`M${LEFT} 690h${WIDE}`} stroke={C.line} strokeWidth="3" />
      <path d={`M${LEFT} 752h${WIDE}M${LEFT} 796h${WIDE}M${LEFT} 858h${WIDE}M${LEFT} 946h${WIDE}`} stroke="#a98657" strokeWidth="3" />
      <path d={`M${LEFT} 858h${WIDE}v88h-${WIDE}z`} fill="#b59263" opacity=".55" />
      {STOPS.map((x, stop) => (
        <g key={x}>
          <path d={`M${x + 150} 826q50-16 104-4 40 12-8 22-70 10-112-2-18-8 16-16z`} fill="#8fa6a0" opacity=".6" />
          <path d={`M${x + 176} 828q30-8 58-2`} stroke="#e6efe2" strokeWidth="3" fill="none" opacity=".8" />
          {[-430, -240, 300, 520, 900].map((d, i) => <path key={d} d={`M${x + d} ${800 + ((i * 29) % 70)}l9-6 8 5-6 5z`} fill={i % 2 ? "#fff6dc" : "#8a9a4a"} stroke={C.line} strokeWidth="1.5" />)}
          <Paan x={x - 505} y={744} s={0.9} />
          <Paan x={x + 470} y={790} s={0.7} />
          <g fill="#fffaf0" fontSize="22" fontWeight="800" textAnchor="middle" style={sign} opacity=".85">
            <text x={x - 205} y="746">{FLOOR_LINES[stop][0]}</text>
            <text x={x + 170} y="746">{FLOOR_LINES[stop][1]}</text>
          </g>
        </g>
      ))}
    </g>
  );
}

/** Platform roof. Its posts stand clear of the coach that is being looked at. */
function Canopy({ i }: { i: number }) {
  const x = STOPS[i];
  const p = PLATFORMS[i];
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      {[-540, 540].map((d) => (
        <g key={d}>
          <path d={`M${x + d - 11} 742V130h22v612z`} fill={IRON} />
          <path d={`M${x + d - 22} 742v-40h44v40zM${x + d - 18} 250h36v12h-36z`} fill={IRON_DARK} />
          <path d={`M${x + d - 90} 136q80 8 80 96M${x + d + 90} 136q-80 8-80 96`} fill="none" stroke={C.line} strokeWidth="13" />
          <path d={`M${x + d - 90} 136q80 8 80 96M${x + d + 90} 136q-80 8-80 96`} fill="none" stroke={IRON} strokeWidth="7" />
          {/* Hazard bands, platform number, notices, stains */}
          {[0, 1, 2].map((n) => <path key={n} d={`M${x + d - 11} ${694 - n * 26}l22-12v13l-22 12z`} fill={C.sign} strokeWidth="2" />)}
          <circle cx={x + d} cy="318" r="21" fill={C.sign} />
          <text x={x + d} y="329" textAnchor="middle" fontSize="31" fontWeight="800" fill="#15120e" stroke="none" style={sign}>{i + 1}</text>
          <path d={`M${x + d - 68} 470h136v56h-136z`} fill={d < 0 ? "#1b5aa0" : "#fffaf0"} />
          <g textAnchor="middle" fontWeight="800" stroke="none" fill={d < 0 ? "#fff" : "#b3261e"} style={sign}>
            <text x={x + d} y="493" fontSize="17" lang="hi">{POST_NOTICES[i][d < 0 ? 0 : 1].hindi}</text>
            <text x={x + d} y="515" fontSize="15">{POST_NOTICES[i][d < 0 ? 0 : 1].text}</text>
          </g>
          {d > 0 ? (
            <>
              <Paan x={x + d - 4} y={588} s={0.95} />
              <Paan x={x + d + 5} y={642} s={0.7} />
            </>
          ) : (
            <>
              {/* Charging point, one phone, no owner in sight */}
              <path d={`M${x + d - 17} 560h34v44h-34z`} fill="#f2e6cc" strokeWidth="2.4" />
              <path d={`M${x + d - 9} 570h6v8h-6zM${x + d + 4} 570h6v8h-6z`} fill="#15120e" strokeWidth="1" />
              <path d={`M${x + d - 6} 578q-8 46 8 52t10 30`} fill="none" strokeWidth="2.5" />
              <path d={`M${x + d + 2} 658h15v26h-15z`} fill="#1f2b27" strokeWidth="2" />
            </>
          )}
          {/* Announcement horn */}
          <path d={`M${x + d + Math.sign(-d) * 12} 268l${Math.sign(-d) * 34} -18v42z`} fill="#c9c0ac" />
        </g>
      ))}
      <path d={`M${x - 640} 100L${x - 600} 44H${x + 600}L${x + 640} 100z`} fill="#a8482f" />
      {range(30).map((n) => <path key={n} d={`M${x - 590 + n * 40.7} 46l${((n - 14.5) * 2.6).toFixed(1)} 53`} stroke="#843c2c" strokeWidth="2.5" />)}
      <path d={`M${x - 644} 100h1288v20H${x - 644}z`} fill={IRON_DARK} />
      {/* Saw-tooth valance */}
      <path d={`M${x - 644} 120${range(46).map(() => "l14 20 14-20").join("")}z`} fill="#f2e6cc" strokeWidth="2" />
      <path d={`M${x - 170} 120v34M${x + 170} 120v34`} strokeWidth="6" />
      <path d={`M${x - 226} 152h452v62h-452z`} fill={C.sign} strokeWidth="4" />
      {[-470, -410, 410, 470].map((d) => <path key={d} d={`M${x + d - 25} 140h50v7h-50z`} fill="#fffbe6" strokeWidth="2" />)}
      {/* Coach indicator, updated by Journey.tsx */}
      <path d={`M${x + 252} 120v50M${x + 342} 120v50`} strokeWidth="5" />
      <path d={`M${x + 238} 160h118v54h-118z`} fill="#170505" strokeWidth="4" />
      <g textAnchor="middle" fill="#ff6546" stroke="none" fontWeight="700" style={{ fontFamily: "var(--font-board)", fontStretch: "75%" }}>
        <text x={x + 297} y="182" fontSize="13">{p.train}</text>
        <text data-indicator="" x={x + 297} y="204" fontSize="16" fill="#ff9470">ON TIME</text>
      </g>
      <path d={`M${x - 219} 159h48v48h-48z`} fill="#15120e" stroke="none" />
      <g stroke="none" style={sign} fontWeight="800">
        <text x={x - 195} y="199" textAnchor="middle" fontSize="44" fill={C.sign}>{p.no}</text>
        <text x={x - 156} y="181" fontSize="19" fill="#15120e">PLATFORM</text>
        <text x={x - 156} y="203" fontSize="19" fill="#15120e" lang="hi">प्लेटफ़ॉर्म</text>
        <text x={x + 212} y="197" textAnchor="end" fontSize="37" fill="#15120e">{p.name}</text>
      </g>
    </g>
  );
}

const place = (f: Flight) => `translate(${f.x} 884) scale(${f.dir} 1)`;
const treads = (n: number) => range(n).map(() => `v${-RISE}h${TREAD}`).join("");

/** Far side of a flight: treads, risers and the railing behind him. Drawn climbing to the right from 0,0. */
function FlightBack({ f, solid }: { f: Flight; solid?: boolean }) {
  const run = f.steps * TREAD;
  const top = f.steps * RISE;
  return (
    <g transform={place(f)} stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      {!solid && [0.42, 0.74, 1].map((t) => (
        <path key={t} d={`M${run * t - 24} 16V${-top * t + 50}h24V16z`} fill={IRON_DARK} />
      ))}
      <path d={solid ? `M0 16V0${treads(f.steps)}V16z` : `M0 16V0${treads(f.steps)}v74h-30L60 16z`} fill={solid ? "#cdb083" : "#b79a6d"} />
      {range(f.steps).map((i) => <path key={i} d={`M${i * TREAD - 3} ${-(i + 1) * RISE}h${TREAD + 3}v8h-${TREAD + 3}z`} fill="#f0deb2" strokeWidth="2" />)}
      {range(f.steps).filter((i) => i % 5 === 2).map((i) => <path key={i} d={`M${i * TREAD + 2} ${-i * RISE - 3}v-19l9 -1v20z`} fill="#8e2a1a" opacity=".6" stroke="none" />)}
      <path d={`M4 -112L${run} ${-top - 82}M4 -62L${run} ${-top - 32}`} stroke={IRON_DARK} strokeWidth="6" />
      {range(Math.ceil(f.steps / 2)).map((i) => <path key={i} d={`M${(i * 2 + 0.5) * TREAD} ${-(i * 2 + 1) * RISE}v-92`} stroke={IRON_DARK} strokeWidth="5" />)}
    </g>
  );
}

/** Near side: the stringer that hides the edge of each tread, and the handrail he walks behind. */
function FlightFront({ f }: { f: Flight }) {
  const run = f.steps * TREAD;
  const top = f.steps * RISE;
  return (
    <g transform={place(f)} stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <path d={`M-6 22V4L${run} ${-top + 4}v34L22 22z`} fill={IRON} />
      <path d={`M0 -76L${run} ${-top - 76}`} strokeWidth="13" strokeLinecap="round" />
      <path d={`M0 -76L${run} ${-top - 76}`} stroke={C.sign} strokeWidth="7" strokeLinecap="round" />
      {[0, 0.25, 0.5, 0.75, 1].map((t) => <path key={t} d={`M${run * t - 4} ${-top * t + 8}v-80h8v80z`} fill={IRON} strokeWidth="2.5" />)}
      {range(f.steps * 2).map((n) => <circle key={n} cx={n * 21.5 + 12} cy={-n * 15 + 13} r="2.4" fill={IRON_DARK} stroke="none" />)}
      {/* Lettering is flipped back so it reads the right way on either slope */}
      {f.steps > 12 && [0.2, 0.55, 0.88].map((t, n) => (
        <g key={t} transform={`translate(${run * t} ${-top * t + 24}) rotate(-34.9) scale(${f.dir} 1)`} stroke="none" fill="#f2e6cc" textAnchor="middle" fontSize="20" fontWeight="800" style={sign}>
          {n % 2 ? <text lang="hi" y="2">कृपया बाएँ चलें</text> : <text y="2">ALIGN LEFT</text>}
        </g>
      ))}
    </g>
  );
}

/** Roofed walkway across the tracks. */
function BridgeBack({ i }: { i: number }) {
  const { from, to } = BRIDGES[i];
  const w = to - from;
  const mid = from + w / 2;
  const roof = DECK - 372;
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      {[from + 30, to - 30].map((x) => <path key={x} d={`M${x - 16} 720V${DECK}h32v${720 - DECK}z`} fill={IRON_DARK} />)}
      {range(4).map((n) => from + 12 + n * ((w - 24) / 3)).map((x) => <path key={x} d={`M${x - 7} ${DECK}V${roof}h14v${DECK - roof}z`} fill={IRON} />)}
      {range(10).map((n) => <path key={n} d={`M${from + n * (w / 10)} ${DECK}l${w / 10} -96M${from + (n + 1) * (w / 10)} ${DECK}l${-w / 10} -96`} stroke={IRON} strokeWidth="5" />)}
      <path d={`M${from} ${DECK - 96}h${w}`} stroke={IRON_DARK} strokeWidth="9" />
      <path d={`M${from - 60} ${roof}l36 -52h${w + 48}l36 52z`} fill="#a8482f" />
      {range(13).map((n) => <path key={n} d={`M${from - 4 + n * ((w + 8) / 12)} ${roof - 50}v49`} stroke="#843c2c" strokeWidth="2.5" />)}
      <path d={`M${from - 60} ${roof}${range(Math.round((w + 120) / 28)).map(() => "l14 18 14-18").join("")}z`} fill="#f2e6cc" strokeWidth="2" />
      {/* Wire mesh above the rail, tube lights, and a notice hung clear of the posts and the handrail */}
      <path d={range(26).map((n) => `M${from + n * (w / 26)} ${DECK - 100}l${w / 26} -52M${from + (n + 1) * (w / 26)} ${DECK - 100}l${-w / 26} -52`).join("")} stroke={IRON_DARK} strokeWidth="1.4" opacity=".7" />
      <path d={`M${from} ${DECK - 152}h${w}`} stroke={IRON_DARK} strokeWidth="5" />
      {[-222, 222].map((d) => <path key={d} d={`M${mid + d - 20} ${roof + 22}h40v8h-40z`} fill="#fffbe6" strokeWidth="2" />)}
      <path d={`M${mid - 120} ${DECK - 160}h116v56h-116z`} fill="#fffaf0" />
      <g stroke="none" textAnchor="middle" fontWeight="800" fill="#b3261e" style={sign}>
        <text x={mid - 62} y={DECK - 136} fontSize="17" lang="hi">{BRIDGE_NOTICES[i].hindi}</text>
        <text x={mid - 62} y={DECK - 115} fontSize="15">{BRIDGE_NOTICES[i].text}</text>
      </g>
      <Paan x={from + 34} y={DECK - 60} />
      <Paan x={mid - 12} y={DECK - 22} s={0.8} />
      <Paan x={to - 30} y={DECK - 44} s={1.1} />
      <path d={`M${mid - 130} ${roof + 10}v24M${mid + 130} ${roof + 10}v24`} strokeWidth="6" />
      <path d={`M${mid - 205} ${roof + 34}h410v58h-410z`} fill={C.sign} strokeWidth="4" />
      <g stroke="none" fill="#15120e" fontWeight="800" fontSize="29" style={sign}>
        <text x={mid - 190} y={roof + 73}>← Platform {i + 1}</text>
        <text x={mid + 190} y={roof + 73} textAnchor="end">Platform {i + 2} →</text>
      </g>
      <path d={`M${from} ${DECK}h${w}v20H${from}z`} fill="#f0deb2" />
    </g>
  );
}

function BridgeFront({ i }: { i: number }) {
  const { from, to } = BRIDGES[i];
  const w = to - from;
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <path d={`M${from} ${DECK + 5}h${w}v66H${from}z`} fill={IRON} />
      {range(10).map((n) => <path key={n} d={`M${from + n * (w / 10)} ${DECK + 66}l${w / 20} -54 ${w / 20} 54`} fill="none" stroke={IRON_DARK} strokeWidth="5" />)}
      <path d={`M${from} ${DECK - 76}h${w}`} strokeWidth="13" />
      <path d={`M${from} ${DECK - 76}h${w}`} stroke={C.sign} strokeWidth="7" />
      {range(5).map((n) => <path key={n} d={`M${from + n * (w / 4) - 4} ${DECK + 8}v-80h8v80z`} fill={IRON} strokeWidth="2.5" />)}
    </g>
  );
}

/** Platform side of the hall he has just walked out of. */
function HallWall() {
  const end = HALL_FLIGHT.x - 40;
  const door = arch(0, 250, LANDING, LANDING - 190, LANDING - 320);
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <path d={`M${LEFT} 700V-900H${end}V700z`} fill="#dfc48f" />
      <path d={`M${LEFT} 700V590H${end}V700z`} fill="#7a2b29" />
      <path d={`M${LEFT} 590H${end}`} stroke={C.stoneLit} strokeWidth="8" />
      <path d={`M${LEFT} 60H${end + 14}v26H${LEFT}z`} fill={C.stoneLit} />
      <path d={`M${end - 46} 700V86h46v614z`} fill={C.stoneLit} />
      <path d={`M${end - 14} 700V86h14v614z`} fill={C.stoneShade} stroke="none" />
      {[-620, -330].map((x) => <path key={x} d={arch(x, 170, LANDING - 70, 430, 330)} fill="#4e7268" />)}
      <path d={door} fill="#5a3b28" />
      <path d={arch(0, 190, LANDING, LANDING - 180, LANDING - 280)} fill="#8a6040" stroke="none" />
      <path d={door.replace(/Z$/, "")} fill="none" stroke={C.brick} strokeWidth="24" />
      <path d={door.replace(/Z$/, "")} fill="none" stroke={C.stoneLit} strokeWidth="24" strokeDasharray="18 24" />
      {/* What a station wall collects over a hundred years */}
      <g stroke="none" textAnchor="middle" style={sign} fontWeight="800" fill="#7a2b29">
        <text x="-470" y="196" fontSize="54" lang="hi">शुभ यात्रा</text>
        <text x="-470" y="240" fontSize="34">HAPPY USER JOURNEY</text>
        <text x="260" y="146" fontSize="24">LABEL YOUR BAGS.</text>
        <text x="260" y="176" fontSize="24">NAME YOUR LAYERS.</text>
      </g>
      <path d="M142 590V96M142 260q60 18 120 0t118 4" fill="none" stroke="#6b5646" />
      <path d="M166 330h186v178H166z" fill="#6a4128" />
      <path d="M176 340h166v158H176z" fill="#2f5a50" />
      {[[184, 366, 46, 60], [236, 362, 44, 56], [288, 368, 46, 66], [186, 434, 58, 54], [254, 440, 78, 50]].map(([x, y, w, h], i) => (
        <g key={i} transform={`rotate(${(i % 3) - 1} ${x} ${y})`}>
          <path d={`M${x} ${y}h${w}v${h}h-${w}z`} fill={["#fff6dc", "#f7c7d3", "#fff6dc", "#f5d98a", "#fff6dc"][i]} strokeWidth="1.6" />
          <path d={range(Math.floor(h / 8) - 1).map((n) => `M${x + 5} ${y + 10 + n * 8}h${w - 10 - ((n * 7) % 12)}`).join("")} stroke="#8a8072" strokeWidth="1.8" />
          <circle cx={x + w / 2} cy={y + 2} r="2.5" fill="#c23a2b" stroke="none" />
        </g>
      ))}
      <text x="259" y="357" textAnchor="middle" fontSize="16" fontWeight="800" fill="#f2e6cc" stroke="none" style={sign}>USER FLOW CHART</text>
      <path d="M-272 262h124v50h-124z" fill="#1b3a8c" />
      <g stroke="none" textAnchor="middle" fill="#fff" fontWeight="800" style={sign}>
        <text x="-210" y="284" fontSize="18" lang="hi">स्टेशन मास्टर</text>
        <text x="-210" y="304" fontSize="15">STATION MASTER</text>
      </g>
      <Paan x={-150} y={606} s={1.1} />
      <Paan x={330} y={640} />
      <Paan x={180} y={626} s={0.8} />
      <path d={`M-120 ${LANDING - 420}h240v54h-240z`} fill={C.sign} strokeWidth="4" />
      <text x="0" y={LANDING - 381} textAnchor="middle" fontSize="33" fontWeight="800" fill="#15120e" stroke="none" style={sign}>TO PLATFORMS</text>
      <path d={`M${LEFT} ${LANDING}H120V900H${LEFT}z`} fill="#cdb083" />
      <path d={`M${LEFT} ${LANDING}H120v16H${LEFT}z`} fill="#f0deb2" />
    </g>
  );
}

/** In front of the trains, behind the crowd. */
export function Platforms() {
  return (
    <svg className="world-svg station-back" viewBox="0 0 1600 900">
      <HallWall />
      <Ground />
      {STOPS.map((x, i) => <Canopy key={x} i={i} />)}
    </svg>
  );
}

/** Stairs and bridges, in front of the crowd and behind him. */
export function Bridges() {
  return (
    <svg className="world-svg" viewBox="0 0 1600 900">
      <FlightBack f={HALL_FLIGHT} solid />
      {BRIDGES.map((b, i) => (
        <g key={b.from}>
          <FlightBack f={b.up} />
          <FlightBack f={b.down} />
          <BridgeBack i={i} />
        </g>
      ))}
    </svg>
  );
}

/** In front of him. */
export function Railings() {
  return (
    <svg className="world-svg" viewBox="0 0 1600 900">
      <FlightFront f={HALL_FLIGHT} />
      {BRIDGES.map((b, i) => (
        <g key={b.from}>
          <FlightFront f={b.up} />
          <FlightFront f={b.down} />
          <BridgeFront i={i} />
        </g>
      ))}
    </svg>
  );
}
