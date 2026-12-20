import { C, range } from "../exterior/draw";

const RED = "#bf2a26";
const RED_DARK = "#8f1d1c";
const BAND = "#ece2cc";

function Bogie({ x }: { x: number }) {
  return (
    <g stroke={C.line} strokeWidth="2">
      <path d={`M${x - 46} 158h92v12h-92z`} fill="#2c2a28" />
      <circle cx={x - 26} cy="172" r="13" fill="#4a4541" />
      <circle cx={x + 26} cy="172" r="13" fill="#4a4541" />
    </g>
  );
}

/** Red LHB coach, 620 long. */
function Coach({ x, code }: { x: number; code: string }) {
  return (
    <g transform={`translate(${x} 0)`} stroke={C.line} strokeWidth="2.5" strokeLinejoin="round">
      <Bogie x={100} />
      <Bogie x={514} />
      <path d="M180 158h250v10H180z" fill="#3a3632" />
      <path d="M4 34Q6 16 26 14H594Q614 16 616 34z" fill="#8d8a80" />
      {range(13).map((i) => <path key={i} d={`M${40 + i * 45} 15v18`} stroke="#6f6c63" strokeWidth="2" />)}
      <path d="M2 32h616v128H2z" fill={RED} />
      <path d="M2 60h616v48H2z" fill={BAND} />
      <path d="M2 148h616v12H2z" fill={RED_DARK} stroke="none" />
      {range(9).map((i) => (
        <g key={i}>
          <path d={`M${86 + i * 51} 64h38v36h-38z`} fill="#35474a" strokeWidth="2" />
          <path d={`M${90 + i * 51} 98l16-32h8l-16 32z`} fill="#fff" opacity=".2" stroke="none" />
          {i % 3 !== 1 && <path d={`M${97 + i * 51} 99v-12q0-9 8-9t8 9v12z`} fill={i % 2 ? "#a56c45" : "#1f2022"} stroke="none" />}
        </g>
      ))}
      {[14, 562].map((d) => (
        <g key={d}>
          <path d={`M${d} 44h42v112h-42z`} fill="#a92320" />
          <path d={`M${d + 10} 56h22v34h-22z`} fill="#35474a" strokeWidth="2" />
          <path d={`M${d - 4} 100v40M${d + 46} 100v40`} stroke={C.sign} strokeWidth="3" />
        </g>
      ))}
      <path d="M232 38h156v16H232z" fill="#fff6dc" strokeWidth="1.6" />
      <g stroke="none" textAnchor="middle" style={{ fontFamily: "var(--font-sign)", fontStretch: "85%" }}>
        <text x="310" y="51" fontSize="14" fontWeight="700" fill="#15120e">ZAIB EXPRESS</text>
        <text x="310" y="135" fontSize="22" fontWeight="800" fill={BAND}>{code}</text>
      </g>
      <path d="M618 128h8v10h-8z" fill="#2c2a28" />
    </g>
  );
}

interface LocoProps { x: number; color?: string; dark?: string; name?: string; line?: number }

/** Electric locomotive, cab at the right-hand end. Every platform repaints the same one. */
export function Loco({ x, color = RED, dark = RED_DARK, name = "ZAIB EXPRESS 12345", line = 2.5 }: LocoProps) {
  return (
    <g transform={`translate(${x} 0)`} stroke={C.line} strokeWidth={line} strokeLinejoin="round">
      <Bogie x={104} />
      <Bogie x={372} />
      <path d="M130 14l40-30 46 24M136-16h68" fill="none" strokeWidth="4" />
      <path d="M96 22h120v-8H96zM270 22h90v-10h-90z" fill="#6f6c63" />
      <path d="M2 160V34q0-12 12-12H410q20 0 30 18l34 66v54z" fill={color} />
      <path d="M2 84h462l11 22v10H2z" fill={BAND} />
      <path d="M2 148h472v12H2z" fill={dark} stroke="none" />
      <path d="M396 40h26q8 0 12 8l14 30h-52z" fill="#35474a" />
      {/* Driver, horns, cattle guard, number plate */}
      <path d="M404 83q0-14 12-14t12 14z" fill="#a9c0cf" strokeWidth="1.2" />
      <path d="M410 62q0-8 7-8t7 8-7 9-7-9z" fill="#8d5a3a" strokeWidth="1.2" />
      <path d="M409 60q0-9 8-9t9 8z" fill="#231814" strokeWidth="1" />
      <path d="M418 20l14-5v10zM418 13l14-5v10z" fill="#c9a24a" strokeWidth="1.2" />
      <path d="M452 160h24l-4 20h-18zM458 160l-2 20M466 160v20" fill="#3a3632" strokeWidth="1.2" />
      <path d="M18 92h66v14H18z" fill="#fff6dc" strokeWidth="1.2" />
      <text x="51" y="103" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15120e" stroke="none" style={{ fontFamily: "var(--font-sign)" }}>WAP-7 31026</text>
      <path d="M404 74l14-30h8l-14 30z" fill="#fff" opacity=".25" stroke="none" />
      <path d="M352 44h30v36h-30z" fill="#35474a" />
      {range(5).map((i) => (
        <path key={i} d={`M${48 + i * 56} 42h40v28h-40zM${52 + i * 56} 50h32M${52 + i * 56} 58h32`} fill={dark} strokeWidth="1.8" />
      ))}
      <circle cx="462" cy="126" r="7" fill="#fff2c2" />
      <path d="M474 146h14v12h-14z" fill="#2c2a28" />
      <text x="190" y="138" textAnchor="middle" fontSize="20" fontWeight="800" fill={BAND} stroke="none" style={{ fontFamily: "var(--font-sign)" }}>
        {name}
      </text>
    </g>
  );
}

const RAKE = ["GS2", "GS1", "S3", "S2", "S1"];
const LENGTH = RAKE.length * 628 + 490;

export default function Train() {
  return (
    <svg className="train" viewBox={`0 0 ${LENGTH} 190`} aria-hidden="true">
      {RAKE.map((code, i) => <Coach key={code} x={i * 628} code={code} />)}
      <Loco x={RAKE.length * 628} />
    </svg>
  );
}
