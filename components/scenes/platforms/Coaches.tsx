import Image from "next/image";
import Link from "next/link";
import CopyEmail from "@/components/station/CopyEmail";
import { CHANNELS, EMAIL, RESUME } from "@/data/contact";
import { PROJECTS } from "@/data/projects";
import { GUARDS_VAN, STACK } from "@/data/stack";
import { C, range } from "../exterior/draw";
import { Loco } from "../hall/Train";
import { COACH } from "./route";

const sign = { fontFamily: "var(--font-sign)", fontStretch: "85%" };

function Wheels({ bellows }: { bellows?: boolean }) {
  return (
    <g strokeWidth="3">
      {/* Bellows between coaches */}
      {bellows && <path d="M-18 60h36v340h-36zM882 60h36v340h-36z" fill="#2b2522" />}
      {bellows && <path d={[-10, -2, 6, 890, 898, 906].map((x) => `M${x} 62v336`).join("")} stroke="#4a4541" strokeWidth="2.5" />}
      <path d="M230 432h440v16H230z" fill="#3a3632" />
      {/* Battery box, air reservoir, tank */}
      <path d="M300 440h110v26H300zM560 440h66v22h-66z" fill="#4a4541" />
      <path d="M430 440h108q12 14 0 28H430q-12-14 0-28z" fill="#5f5a54" />
      <path d="M337 440v26M374 440v26" strokeWidth="2" />
      {[170, 730].map((x) => (
        <g key={x}>
          <path d={`M${x - 98} 426h196v28H${x - 98}z`} fill="#2c2a28" />
          {[-52, 52].map((d) => <circle key={d} cx={x + d} cy="452" r="26" fill="#4a4541" />)}
          {[-52, 52].map((d) => (
            <g key={d} className="coach-wheel" style={{ transformOrigin: `${x + d}px 452px` }}>
              <circle cx={x + d} cy="452" r="18" fill="#6b645c" strokeWidth="2" />
              <path d={`M${x + d - 18} 452h36M${x + d} 434v36`} strokeWidth="4" />
            </g>
          ))}
          <path d={`M${x - 24} 430h8v22h-8zM${x - 4} 430h8v22h-8zM${x + 16} 430h8v22h-8z`} fill="#c9a24a" strokeWidth="1.6" />
        </g>
      ))}
    </g>
  );
}

const FACES = ["#a56c45", "#74472d", "#b57f55", "#8d5a3a"];
const SHIRTS = ["#d89a3a", "#5c9aa5", "#f4ecd8", "#a23a5c", "#54407a"];

/** Barred window with whoever got the window seat. */
function Window({ x, who }: { x: number; who: number }) {
  return (
    <g>
      <path d={`M${x} 108h92v112h-92z`} fill="#35474a" />
      {who % 4 !== 3 && (
        <g strokeWidth="2.4">
          <path d={`M${x + 20} 219v-22q2-18 26-18t26 18v22z`} fill={SHIRTS[who % 5]} />
          <path d={`M${x + 33} 158q0-16 13-16t13 16-13 20-13-20z`} fill={FACES[who % 4]} />
          <path d={`M${x + 31} 158q-2-21 15-21t15 21q-7-9-30 0z`} fill="#231814" />
          <path d={`M${x + 41} 160h1M${x + 51} 160h1`} strokeWidth="3" strokeLinecap="round" />
          {who % 3 === 0 && <path d={`M${x + 39} 169q7-4 14 0-7 4-14 0z`} fill="#231814" strokeWidth="1" />}
        </g>
      )}
      <path d={`M${x + 12} 214l40-100h14l-40 100z`} fill="#fff" opacity=".14" stroke="none" />
      <path d={range(5).map((n) => `M${x} ${126 + n * 19}h92`).join("")} stroke="#c9c0ac" strokeWidth="2.6" />
      <path d={`M${x - 5} 220h102v8h-102z`} fill="#c9c0ac" strokeWidth="2" />
    </g>
  );
}

/** Man at the open door, enjoying the breeze against all advice. */
function DoorMan({ x, n }: { x: number; n: number }) {
  return (
    <g strokeWidth="2.8">
      <path d={`M${x + 8} 72h56v340h-56z`} fill="#231814" />
      <path d={`M${x + 24} 300h26l2 108h-11l-4-80-4 80h-11z`} fill="#4b6288" />
      <path d={`M${x + 20} 406h16v8h-16zM${x + 38} 406h16v8h-16z`} fill="#15120e" strokeWidth="2" />
      <path d={`M${x + 16} 306v-76q2-16 21-16t21 16v76z`} fill={SHIRTS[n % 5]} />
      <path d={`M${x + 18} 234l-16 34M${x + 56} 234l14 32`} strokeWidth="14" strokeLinecap="round" />
      <path d={`M${x + 18} 234l-16 34M${x + 56} 234l14 32`} stroke={FACES[n % 4]} strokeWidth="9" strokeLinecap="round" />
      <path d={`M${x + 22} 190q0-19 15-19t15 19-15 24-15-24z`} fill={FACES[n % 4]} />
      <path d={`M${x + 20} 190q-2-25 17-25t17 25q-8-11-34 0z`} fill="#231814" />
      <path d={`M${x + 31} 193h1M${x + 43} 193h1`} strokeWidth="3.5" strokeLinecap="round" />
      <path d={`M${x + 31} 203q6 4 12 0`} fill="none" strokeWidth="2" />
    </g>
  );
}

/** Last vehicle: red lamp and the LV plate that tells the next station the whole train has passed. */
const TailLamp = () => (
  <g stroke={C.line} strokeWidth="2.5">
    <circle className="tail-lamp" cx="-6" cy="350" r="13" fill="#ff4a2e" />
    <path d="M-34 368h46v28h-46z" fill={C.sign} />
    <text x="-11" y="390" textAnchor="middle" fontSize="22" fontWeight="800" fill="#15120e" stroke="none" style={sign}>LV</text>
  </g>
);

interface CoachBodyProps { body: string; dark: string; name: string; hindi: string; code: string; n: number; last: boolean }

/** A passenger coach: windows and doors at the ends, the whole middle left clear for the poster. */
function CoachBody({ body, dark, name, hindi, code, n, last }: CoachBodyProps) {
  return (
    <svg className="coach-body" viewBox="0 0 900 480" aria-hidden="true">
      <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
        <path d="M-16 396h30v14h-30zM886 396h30v14h-30z" fill="#2c2a28" />
        <Wheels bellows />
        <path d="M6 34Q8 4 40 2H860Q892 4 894 34z" fill="#8d8a80" />
        {range(17).map((i) => <path key={i} d={`M${50 + i * 50} 4v28`} stroke="#6f6c63" strokeWidth="2" />)}
        <path d="M2 32h896v398H2z" fill={body} />
        <path d="M2 336h896v72H2z" fill="#ece2cc" />
        <path d="M2 408h896v22H2z" fill={dark} />
        {/* Roof vents, rivets, rain streaks */}
        {range(6).map((i) => <path key={i} d={`M${112 + i * 128} 3v-9h30v9z`} fill="#6f6c63" strokeWidth="2" />)}
        <path d="M100 42h700M100 330h700" stroke={dark} strokeWidth="3.5" strokeDasharray="1 11" strokeLinecap="round" />
        <path d={range(10).map((i) => `M${110 + i * 17 + (i > 4 ? 520 : 0)} 34v${16 + ((i * 17) % 30)}`).join("")} stroke="#2c1c16" opacity=".16" />
        <Window x={104} who={n * 3} />
        <Window x={704} who={n * 3 + 7} />
        {[16, 812].map((x) => (
          <g key={x}>
            <path d={`M${x} 58h72v368h-72z`} fill={dark} />
            {/* Someone hangs out of one door of every other coach. The rest carry the chart. */}
            {n % 2 === 1 && x === (n % 4 === 1 ? 16 : 812) ? (
              <DoorMan x={x} n={n} />
            ) : (
              <>
                <path d={`M${x + 16} 84h40v90h-40z`} fill="#35474a" />
                <path d={`M${x + 12} 190h48v40h-48z`} fill="#fff6dc" strokeWidth="1.8" />
                <path d={`M${x + 17} 199h36M${x + 17} 207h30M${x + 17} 215h38M${x + 17} 223h24`} stroke="#8a8072" strokeWidth="2" />
              </>
            )}
            <path d={`M${x + 8} 430h56v7h-56zM${x + 12} 446h48v7h-48z`} fill="#c9c0ac" strokeWidth="2" />
            <path d={`M${x - 6} 232v112M${x + 78} 232v112`} stroke={C.sign} strokeWidth="5" />
          </g>
        ))}
      </g>
      <g fill="#ece2cc" textAnchor="middle" fontSize="19" fontWeight="700" style={sign}>
        {[150, 750].map((x) => (
          <g key={x}>
            <text x={x} y="250" lang="hi" fontSize="18">{hindi}</text>
            <text x={x} y="271">{name}</text>
            <path d={`M${x - 36} 282h72v34h-72z`} fill="#f2e6cc" stroke={C.line} strokeWidth="2" />
            <text x={x} y="308" fontSize="25" fontWeight="800" fill="#15120e">{code}</text>
            <text x={x} y="97" fontSize="15">{x < 400 ? "NR 12345" : code.startsWith("M") ? "RMS VAN" : "SLEEPER"}</text>
          </g>
        ))}
      </g>
      {last && <TailLamp />}
    </svg>
  );
}

function WagonBody({ body, dark, code, last }: { body: string; dark: string; code: string; last: boolean }) {
  return (
    <svg className="coach-body" viewBox="0 0 900 480" aria-hidden="true">
      <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
        <path d="M-16 396h30v14h-30zM886 396h30v14h-30z" fill="#2c2a28" />
        <Wheels />
        <path d="M2 26h896v404H2z" fill={body} />
        {[40, 96, 152, 208, 692, 748, 804, 860].map((x) => <path key={x} d={`M${x - 6} 26h12v404h-12z`} fill={dark} strokeWidth="2" />)}
        <path d="M-4 14h908v22H-4zM-4 412h908v20H-4z" fill={dark} />
        {/* Rivets, rust, chalk marks, hand brake */}
        <path d="M14 25h872M14 422h872" stroke={body} strokeWidth="5" strokeDasharray="1 17" strokeLinecap="round" />
        <path d="M60 36v54M118 36v30M188 36v72M720 36v44M776 36v26M838 36v66M74 412v-40M180 412v-26M824 412v-48" stroke="#2c1c16" strokeWidth="7" opacity=".2" />
        <path d="M66 312l16 20 22-34M124 330q10-30 24-10t-16 14M712 308h24l-20 26h24M64 130h34M64 140h22" fill="none" stroke="#f2e6cc" opacity=".75" strokeLinecap="round" />
        <circle cx="830" cy="346" r="30" fill="none" strokeWidth="9" />
        <circle cx="830" cy="346" r="30" fill="none" stroke="#c9c0ac" strokeWidth="4" />
        <path d="M800 346h60M830 316v60" strokeWidth="4" />
      </g>
      {last && <TailLamp />}
      <g fill="#f2e6cc" fontSize="23" fontWeight="800" textAnchor="middle" style={sign}>
        {[124, 776].map((x) => (
          <g key={x}>
            <path d={`M${x - 70} 196h140v74H${x - 70}z`} fill={dark} stroke={C.line} strokeWidth="2" />
            <text x={x} y="228">{code}</text>
            <text x={x} y="255" fontSize="18">Z. RLY</text>
            <text x={x} y="172" fontSize="18">{x < 400 ? "CC 58.2 T" : "TARE 8 PX"}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** One vehicle. Coach 0 is next to the engine, so it is the first to stop in front of him. */
function Coach({ train, i, children }: { train: number; i: number; children: React.ReactNode }) {
  return (
    <li className="coach" data-coach={`${train}-${i}`} style={{ left: `calc(var(--u) * ${-i * COACH - 450})` }}>
      {children}
    </li>
  );
}

function Engine({ color, dark, name }: { color: string; dark: string; name: string }) {
  return (
    <svg className="engine" viewBox="0 -24 496 216" aria-hidden="true">
      <Loco x={0} color={color} dark={dark} name={name} line={1.3} />
    </svg>
  );
}

export function ProjectTrain() {
  return (
    <>
      <Engine color="#bf2a26" dark="#8f1d1c" name="ZAIB EXPRESS 12345" />
      <ul>
        {PROJECTS.map((p, i) => (
          <Coach key={p.slug} train={0} i={i}>
            <CoachBody body="#bf2a26" dark="#8f1d1c" name="ZAIB EXPRESS" hindi="ज़ैब एक्सप्रेस" code={p.coach.split(" ")[0]} n={i} last={i === PROJECTS.length - 1} />
            <Link href={`/projects/${p.slug}`} className="coach-link">
              <span className="coach-panel">
                <Image src={p.hero.src} alt={p.hero.alt} fill loading="eager" fetchPriority="low" sizes="(max-width: 700px) 300px, 640px" className="object-cover" />
              </span>
              <span className="coach-caption">
                <span className="coach-title">{p.title}</span>
                <span className="coach-go">{p.class === "case-study" ? "Read case study" : "See the screens"} →</span>
              </span>
            </Link>
          </Coach>
        ))}
      </ul>
    </>
  );
}

const LETTERS = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, go: "Write to me" },
  ...CHANNELS.map((c) => ({ ...c, go: `Open ${c.label}` })),
  { label: "Résumé", value: "PDF", href: RESUME, go: "Open résumé" },
];

/** Airmail border, drawn as shapes: a striped CSS gradient makes the GPU stall the first time it appears. */
const Airmail = () => (
  <svg className="airmail" viewBox="0 0 440 262" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 0h440v262H0z" fill="#fffaf0" />
    {range(24).map((i) => <path key={i} d={`M${i * 25 - 120} 262h15L${i * 25 + 15} 0h-15z`} fill={i % 2 ? "#c23a2b" : "#1b3a8c"} />)}
  </svg>
);

export function MailTrain() {
  return (
    <>
      <Engine color="#1b3a8c" dark="#122a68" name="DAK MAIL" />
      <ul>
        {LETTERS.map((l, i) => (
          <Coach key={l.label} train={1} i={i}>
            <CoachBody body="#1b3a8c" dark="#122a68" name="DAK MAIL" hindi="डाक मेल" code={`M${i + 1}`} n={i} last={i === LETTERS.length - 1} />
            <a href={l.href} className="coach-link" {...(l.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}>
              <span className="coach-panel envelope">
                <Airmail />
                <span className="envelope-paper">
                  <svg className="stamp" viewBox="0 0 70 84" aria-hidden="true">
                    <path d="M3 3h64v78H3z" fill="#c23a2b" stroke="#fffaf0" strokeWidth="6" strokeDasharray="5 4" />
                    <path d="M14 58V38q0-14 21-18 21 4 21 18v20z" fill="#f2e6cc" />
                    <path d="M28 58V44q0-7 7-7t7 7v14z" fill="#c23a2b" />
                    <text x="35" y="72" textAnchor="middle" fontSize="11" fontWeight="800" fill="#f2e6cc" style={sign}>DAK ₹5</text>
                  </svg>
                  <span className="envelope-label">{l.label}</span>
                  <span className="envelope-value">{l.value}</span>
                </span>
              </span>
              <span className="coach-caption">
                <span className="coach-title">{l.label}</span>
                {i > 0 && <span className="coach-go">{l.go} →</span>}
              </span>
            </a>
            {i === 0 && <CopyEmail className="coach-copy" />}
          </Coach>
        ))}
      </ul>
    </>
  );
}

const WAGONS = [...STACK, { code: "GUARD", category: "Guard's Van", items: GUARDS_VAN.split(" · ") }];
/** The goods train has one more vehicle than it has wagons: The End. */
export const COACH_COUNTS = [PROJECTS.length, LETTERS.length, WAGONS.length + 1];
const PAINT = [["#7a3d1e", "#5c2c14"], ["#4e6258", "#384841"], ["#8a5a24", "#694317"]];

export function GoodsTrain() {
  return (
    <>
      <Engine color="#1e7a4f" dark="#155a3a" name="GOODS SPECIAL" />
      <ul>
        {WAGONS.map((w, i) => {
          const [body, dark] = PAINT[i % PAINT.length];
          return (
            <Coach key={w.code} train={2} i={i}>
              <WagonBody body={body} dark={dark} code={w.code} last={false} />
              <div className="coach-panel crates" data-few={w.items.length < 5 || undefined}>
                {w.items.map((item) => <span key={item} className="crate">{item}</span>)}
              </div>
              <h3 className="coach-caption"><span className="coach-title small">{w.category}</span></h3>
            </Coach>
          );
        })}
        <Coach train={2} i={WAGONS.length}>
          <WagonBody body="#a3262a" dark="#701719" code="LAST" last />
          <div className="coach-panel the-end">
            <p className="the-end-title">The End</p>
            <p className="the-end-hindi" lang="hi">समाप्त</p>
          </div>
          <p className="coach-caption"><span className="coach-title small">Thanks for travelling</span></p>
        </Coach>
      </ul>
    </>
  );
}
