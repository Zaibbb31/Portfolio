import type { CSSProperties } from "react";
import { C, range } from "./draw";

function Wheel({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#2b2522" stroke={C.line} strokeWidth="3" />
      <g className="wheel">
        <circle r={r * 0.56} fill="#c9c0ac" stroke={C.line} strokeWidth="2" />
        <path d={`M${-r * 0.5} 0h${r}M0 ${-r * 0.5}v${r}`} stroke="#8a8072" strokeWidth="3" />
      </g>
      <circle r={r * 0.18} fill={C.line} />
    </g>
  );
}

/** Black-and-yellow auto, facing right. 270 x 190, wheels on y = 184. */
export function Auto({ passenger = true, plate = "ZB 31 UX 2025", mirrored }: { passenger?: boolean; plate?: string; mirrored?: boolean }) {
  return (
    <g strokeLinejoin="round">
      <ellipse cx="134" cy="184" rx="122" ry="7" fill="#3b2418" opacity=".32" />
      <Wheel x={62} y={162} r={22} />
      <Wheel x={226} y={162} r={22} />
      <g className="chassis">
        {/* Cabin shadow and the people in it */}
        <path d="M34 36h142l28 62-22 46H34z" fill="#3a2a22" />
        {passenger && (
          <g stroke={C.line} strokeWidth="2.5">
            <path d="M64 130V92q2-14 18-14t18 14v38z" fill="#a23a5c" />
            <path d="M71 64q0-13 12-13t12 13-12 15-12-15z" fill="#a56c45" />
            <path d="M69 66q-2-18 14-18 14 0 13 13-10-4-18 2-2 8-5 8z" fill="#231814" />
          </g>
        )}
        <g stroke={C.line} strokeWidth="2.5">
          <path d="M132 134V94q2-15 18-15 15 0 18 13l4 42z" fill="#b79a63" />
          <path d="M140 63q0-14 13-14t13 13l3 7-4 2q-1 10-12 9-13-2-13-17z" fill="#8d5a3a" />
          <path d="M138 66q-3-20 15-20 14 1 13 12-10-1-16 1-3 9-8 10z" fill="#2a201c" />
          <path d="M156 92l18 18 18-8" fill="none" stroke={C.line} strokeWidth="13" strokeLinecap="round" />
          <path d="M156 92l18 18 18-8" fill="none" stroke="#b79a63" strokeWidth="8" strokeLinecap="round" />
          <path d="M186 92l16 12M196 98l-6 34" stroke={C.line} strokeWidth="5" />
        </g>
        {/* Tub */}
        <path d="M16 148V102q0-8 8-8h88l10 44h42l14-40h16q26 8 38 36 4 14-4 18h-22q-2-18-20-18t-22 18H88q-4-20-26-20t-26 20H24q-8 0-8-4z" fill="#2d2f31" stroke={C.line} strokeWidth="3" />
        <path d="M18 112h98l3 10H18z" fill={C.sign} />
        <path d="M122 138h42l3-9h-47z" fill="#4a4d50" stroke={C.line} strokeWidth="2" />
        <path d="M204 106q14 8 22 26" fill="none" stroke="#5c6064" strokeWidth="4" strokeLinecap="round" />
        <path d="M198 152q4-22 28-22 22 0 28 18l-8 2q-6-10-20-10-16 0-20 12z" fill={C.sign} stroke={C.line} strokeWidth="3" />
        {/* Canopy */}
        <path d="M20 96L28 34Q31 16 50 14H152Q172 14 180 28L184 40H44Q38 40 37 48L31 96Z" fill="#f0b21c" stroke={C.line} strokeWidth="3" />
        <path d="M28 34Q31 16 50 14H152Q168 14 176 24L36 28Z" fill="#ffd25a" opacity=".8" />
        <path d="M62 16v24M96 15v25M130 15v25" stroke="#c98a10" strokeWidth="2.5" />
        <path d="M110 40v56" stroke={C.line} strokeWidth="6" />
        {/* Windscreen */}
        <path d="M180 28l26 72" stroke={C.line} strokeWidth="7" />
        <path d="M180 34l-6 6 22 58 8 2z" fill="#cfe0da" opacity=".55" />
        <circle cx="238" cy="112" r="10" fill="#fff2c2" stroke={C.line} strokeWidth="3" />
        <path d="M204 80l14-8v14z" fill="#2d2f31" stroke={C.line} strokeWidth="2" />
        <path d="M26 128h66v13H26z" fill="#fff6dc" stroke={C.line} strokeWidth="1.5" />
        <text x="59" y="138.5" transform={mirrored ? "matrix(-1 0 0 1 118 0)" : undefined} fontSize="10" fontWeight="700" textAnchor="middle" fill="#15120e" style={{ fontFamily: "var(--font-sign)" }}>{plate}</text>
        <path d="M14 104h6v12h-6z" fill="#c23a2b" stroke={C.line} strokeWidth="1.5" />
        {/* Nimbu-mirchi against the evil eye and scope creep */}
        <path d="M250 134v8" stroke={C.line} strokeWidth="1.5" />
        <circle cx="250" cy="144" r="3" fill="#e9cf4a" />
        <path d="M247 148l6 2M247 152l6 1" stroke="#3e7a3a" strokeWidth="2.5" />
      </g>
    </g>
  );
}

/** Cream Ambassador, facing right. 430 x 170, wheels on y = 164. */
export function Ambassador() {
  return (
    <g strokeLinejoin="round">
      <ellipse cx="214" cy="164" rx="206" ry="8" fill="#3b2418" opacity=".32" />
      <g className="chassis">
        <path d="M14 128Q10 92 34 84L84 78Q104 26 142 20H246Q280 22 306 74L372 82Q410 88 416 118L414 136H18Z" fill="#f2e6cc" stroke={C.line} strokeWidth="3.5" />
        <path d="M14 116q196 14 402 0l-2 20H18z" fill="#d6c4a0" />
        <path d="M100 76Q116 36 144 32H190V78ZM200 32H244Q268 34 290 78H200Z" fill="#6f8783" stroke={C.line} strokeWidth="3" />
        <path d="M112 76q12-32 34-38l12 0-26 38zM214 78l18-44h12l-16 44z" fill="#dfe9df" opacity=".5" />
        {/* Back-seat curtain, for importance */}
        <path d="M150 34h38v28q-6 5-10 0-5 5-10 0-5 5-10 0-4 3-8 0z" fill="#e8dcc0" stroke={C.line} strokeWidth="1.8" />
        <path d="M226 78V62q0-14 12-14t12 14v16z" fill="#3a2a22" />
        <path d="M196 30v104M98 80q-8 30 2 54M302 80q10 26 0 54" fill="none" stroke={C.line} strokeWidth="2" />
        <path d="M172 92h14M276 92h14" stroke="#8a8072" strokeWidth="4" strokeLinecap="round" />
        <path d="M150 14h26v6h-26z" fill="#c23a2b" stroke={C.line} strokeWidth="2" />
        <circle cx="402" cy="104" r="9" fill="#fff2c2" stroke={C.line} strokeWidth="3" />
        <path d="M12 104h9v14h-9z" fill="#c23a2b" stroke={C.line} strokeWidth="2" />
        <path d="M392 134h32v10h-32zM6 134h34v10H6z" fill="#c9c0ac" stroke={C.line} strokeWidth="2.5" />
        <path d="M52 142q0-38 38-38t38 38zM300 142q0-38 38-38t38 38z" fill="#4a3a2e" stroke={C.line} strokeWidth="3" />
      </g>
      <Wheel x={90} y={140} r={25} />
      <Wheel x={338} y={140} r={25} />
    </g>
  );
}

/** Retired state bus, parked. Cropped by the edge of the frame on purpose. */
export function Bus() {
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <ellipse cx="330" cy="262" rx="330" ry="9" fill="#3b2418" opacity=".3" stroke="none" />
      <path d="M10 244V44q0-22 24-22h600q20 0 20 20v202z" fill="#b5382a" />
      <path d="M10 150h644v22H10z" fill="#f2e6cc" />
      <path d="M26 46h66v92H26z" fill="#6f8783" />
      <path d="M34 130l30-78h16l-30 78z" fill="#dfe9df" opacity=".45" stroke="none" />
      {range(6).map((i) => (
        <g key={i}>
          <path d={`M${112 + i * 88} 56h74v66h-74z`} fill="#4d5f5c" />
          <path d={`M${112 + i * 88} 78h74M${112 + i * 88} 92h74M${112 + i * 88} 106h74`} strokeWidth="2.5" stroke="#d8cdb4" />
        </g>
      ))}
      <path d="M22 26h86v18H22z" fill="#15120e" />
      <text x="65" y="40" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.sign} stroke="none" style={{ fontFamily: "var(--font-sign)" }}>31 DEADLINE</text>
      <text x="330" y="167" textAnchor="middle" fontSize="18" fontWeight="700" fill="#6b1f24" stroke="none" style={{ fontFamily: "var(--font-sign)" }}>HORN OK PLEASE</text>
      <circle cx="26" cy="204" r="11" fill="#fff2c2" />
      <path d="M120 196q60 12 140 2M300 210l120-4" stroke="#8c281d" strokeWidth="4" fill="none" />
      <path d="M2 230h70v12H2z" fill="#c9c0ac" />
      <Wheel x={138} y={232} r={30} />
      <Wheel x={520} y={232} r={30} />
    </g>
  );
}

interface DriveProps {
  children: React.ReactNode;
  box: [number, number];
  /** Wheel contact line and drawn height, in world units. */
  y: number;
  h: number;
  dir?: 1 | -1;
  seconds: number;
  start: number;
}

/** Sends a vehicle across the road and back round again. */
export function Drive({ children, box: [w, hBox], y, h, dir = 1, seconds, start }: DriveProps) {
  return (
    <svg
      className={`vehicle ${dir === 1 ? "go-right" : "go-left"}`}
      viewBox={`0 0 ${w} ${hBox}`}
      aria-hidden="true"
      style={{
        width: `${((h / hBox) * w) / 16}%`,
        bottom: `${(900 - y) / 9}%`,
        "--travel": `${seconds}s`,
        "--delay": `${-start * seconds}s`,
        "--at": dir === 1 ? start : 1 - start,
        zIndex: Math.round(y),
      } as CSSProperties}
    >
      <g transform={dir === -1 ? `matrix(-1 0 0 1 ${w} 0)` : undefined}>{children}</g>
    </svg>
  );
}
