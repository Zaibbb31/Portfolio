import { C, Limb } from "@/components/scenes/exterior/draw";

const HOODIE = "#1e7a4f";
const HOODIE_DARK = "#155a3a";
const DENIM = "#9dbfd8";
const DENIM_FAR = "#7398b5";
const SKIN = "#a56c45";
const HAIR = "#241a16";

function Leg({ side }: { side: "near" | "far" }) {
  const rest = "M0 -138L6 -76 0 -14";
  return (
    <g data-leg={side}>
      <path d={rest} fill="none" stroke={C.line} strokeWidth="35" strokeLinecap="round" strokeLinejoin="round" />
      <path d={rest} fill="none" stroke={side === "near" ? DENIM : DENIM_FAR} strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" />
      <g className="shoe" stroke={C.line} strokeWidth="3" strokeLinejoin="round">
        <path d="M-17 -4v-18h24q4 10 20 11 10 2 10 11v4h-54z" fill="#fff8e6" />
        <path d="M-17 -22h9v14h-9z" fill="#c23a2b" strokeWidth="2" />
        <path d="M-19 -4h57v7h-57z" fill="#e0d3b6" />
      </g>
    </g>
  );
}

/**
 * Zaib from the side, facing right, in the same 180 x 345 box as Protagonist so the two can be swapped.
 * gait.ts places the feet on real treads and moves everything above them.
 */
export default function ZaibSide() {
  return (
    <svg className="protagonist zaib-side" viewBox="0 0 180 345" aria-hidden="true">
      <g transform="translate(90 330)">
        <ellipse data-shadow cx="4" cy="0" rx="58" ry="8" fill="#3b2418" opacity=".3" />
        <g data-upper="far">
          <g data-arm="far">
            <Limb d="M0 -246L-6 -198 12 -160" w={21} c={HOODIE_DARK} />
            <circle cx="15" cy="-150" r="9" fill={SKIN} stroke={C.line} strokeWidth="2.5" />
          </g>
        </g>
        <Leg side="far" />
        <Leg side="near" />
        <g data-upper="near">
          <path d="M-20 -270C-38 -258 -40 -236 -37 -206L-33 -130Q0 -120 33 -131L35 -200C36 -236 34 -258 16 -270Z" fill={HOODIE} stroke={C.line} strokeWidth="3" strokeLinejoin="round" />
          <path d="M-20 -262C-34 -250 -36 -232 -34 -206L-30 -140Q-18 -136 -10 -136C-22 -176 -24 -226 -20 -262Z" fill={HOODIE_DARK} opacity=".7" />
          <path d="M-34 -146Q0 -136 34 -147L33 -131Q0 -120 -33 -130Z" fill={HOODIE_DARK} stroke={C.line} strokeWidth="2.5" />
          {/* Sling bag */}
          <g stroke={C.line} strokeLinejoin="round">
            <path d="M14 -262L-26 -178" strokeWidth="13" fill="none" />
            <path d="M14 -262L-26 -178" stroke="#8a5a38" strokeWidth="8" fill="none" />
            <path d="M-52 -184L-12 -180 -14 -128 -54 -134Z" fill="#8a5a38" strokeWidth="3" />
            <path d="M-52 -184L-12 -180 -13 -158 -53 -162Z" fill="#a8744a" strokeWidth="2.5" />
            <path d="M-37 -166h9v10h-9z" fill="#e3b04b" strokeWidth="2" />
          </g>
          <Limb d="M2 -262V-284" w={19} c={SKIN} o={4} />
          <path d="M-22 -312C-22 -338 24 -340 27 -314L36 -300 28 -296C29 -282 20 -276 6 -278 -14 -278 -22 -292 -22 -312Z" fill={SKIN} stroke={C.line} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M17 -311q5 -3 9 0" fill="none" stroke={HAIR} strokeWidth="3" strokeLinecap="round" />
          <circle cx="21" cy="-304" r="2.4" fill={C.line} />
          <path d="M16 -287q5 2 10 -1" fill="none" stroke={C.line} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M-12 -280C-26 -286 -32 -300 -28 -316 -30 -332 -10 -342 2 -336 16 -342 34 -332 30 -316 22 -320 14 -318 10 -318 8 -310 6 -304 2 -302 -2 -290 -4 -284 -12 -280Z" fill={HAIR} stroke={C.line} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M-5 -304q-8 -4 -8 4 1 9 9 8z" fill={SKIN} stroke={C.line} strokeWidth="2.2" />
          <path d="M-32 -262C-42 -282 -22 -284 -8 -276 6 -274 22 -276 22 -264 16 -250 0 -246 -14 -244 -28 -246 -30 -254 -32 -262Z" fill="#268c5c" stroke={C.line} strokeWidth="3" strokeLinejoin="round" />
          <g data-arm="near">
            <Limb d="M0 -242L-8 -196 10 -156" w={22} c={HOODIE} />
            <path d="M-17 -196q8 5 18 1" stroke={HOODIE_DARK} strokeWidth="3" fill="none" />
            <circle cx="14" cy="-145" r="9.5" fill={SKIN} stroke={C.line} strokeWidth="2.5" />
          </g>
        </g>
      </g>
    </svg>
  );
}
