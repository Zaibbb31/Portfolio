import { C, Limb } from "@/components/scenes/exterior/draw";

const HOODIE = "#1e7a4f";
const HOODIE_DARK = "#155a3a";
const DENIM = "#9dbfd8";
const DENIM_DARK = "#7398b5";
const SKIN = "#a56c45";
const HAIR = "#241a16";

/**
 * Zaib, always from behind. Origin is the ground between his feet, height about 322.
 * Joints are separate groups (char-*) so later scenes can walk the same rig.
 */
export default function Protagonist({ className }: { className?: string }) {
  return (
    <svg id="protagonist" className={className} viewBox="0 0 180 345" aria-hidden="true">
      {/* The viewBox starts at 0,0 so every browser agrees on where the joints are */}
      <g transform="translate(90 330)">
      <ellipse cx="14" cy="0" rx="78" ry="9" fill="#3b2418" opacity=".34" />
      {/* Weight on the left leg, right knee soft. Journey.tsx lifts each leg by setting --l and --r from 0 to 1. */}
      <g className="char-body">
      <g id="char-leg-left" className="char-leg left">
        <Limb d="M-19 -146L-21 -76 -21 -20" w={32} c={DENIM} />
        <path d="M-8 -140L-9 -74 -8 -14" stroke={DENIM_DARK} strokeWidth="7" fill="none" />
        <path d="M-34 -70q12 6 22 1M-35 -30q14 7 26 0M-35 -22q14 6 26 0" stroke={DENIM_DARK} strokeWidth="2.5" fill="none" />
        <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
          <path d="M-40 -2v-9q1-12 18-12t19 12v9z" fill="#fff8e6" />
          <path d="M-27 -22h11v12h-11z" fill="#c23a2b" strokeWidth="2" />
          <path d="M-42 -5h40v7h-40z" fill="#e0d3b6" />
          <path className="sole" d="M-38 2q-2-20 16-20t17 20q-16 8-33 0z" fill="#b9a988" />
        </g>
      </g>
      <g id="char-leg-right" className="char-leg right">
        <Limb d="M20 -146L25 -78 29 -20" w={32} c={DENIM} />
        <path d="M33 -140L38 -76 42 -16" stroke={DENIM_DARK} strokeWidth="7" fill="none" />
        <path d="M12 -72q12 6 22 1M16 -30q14 7 26 0M16 -22q14 6 26 0" stroke={DENIM_DARK} strokeWidth="2.5" fill="none" />
        <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
          <path d="M12 -2v-9q1-12 18-12t22 12v9z" fill="#fff8e6" />
          <path d="M25 -22h11v12h-11z" fill="#c23a2b" strokeWidth="2" />
          <path d="M10 -5h44v7h-44z" fill="#e0d3b6" />
          <path className="sole" d="M14 2q-2-20 16-20t19 20q-17 8-35 0z" fill="#b9a988" />
        </g>
      </g>
      {/* Seat and back pockets */}
      <path d="M-38 -158H38L37 -124Q20 -114 2 -122L0 -130 -2 -122Q-20 -114 -37 -124Z" fill={DENIM} />
      <path d="M-38 -150L-37 -124Q-20 -114 -2 -122L0 -132 2 -122Q20 -114 37 -124L38 -150" fill="none" stroke={C.line} strokeWidth="2.5" />
      <path d="M-29 -142h20v15l-10 6-10-6zM10 -142h20v15l-10 6-10-6z" fill={DENIM_DARK} stroke="#5d7f9b" strokeWidth="2" />
      <path d="M-28 -136q9 5 18 0M11 -136q9 5 18 0" stroke="#e3b04b" strokeWidth="1.5" fill="none" />

      <g className="char-breathe">
        <g id="char-arm-left">
          <Limb d="M-46 -244L-57 -196 -49 -152" w={23} c={HOODIE} />
          <path d="M-62 -196q8 4 14-1M-60 -186q8 4 14 0" stroke={HOODIE_DARK} strokeWidth="3" fill="none" />
        </g>
        {/* Right forearm swings up to check the phone, then goes back in the pocket */}
        <g id="char-arm-right">
          <g className="char-forearm">
            <Limb d="M57 -196L49 -152" w={22} c={HOODIE} />
          </g>
          <Limb d="M46 -244L57 -196" w={23} c={HOODIE} />
          <path d="M50 -196q8 4 14-1" stroke={HOODIE_DARK} strokeWidth="3" fill="none" />
        </g>

        <g id="char-torso">
          <path d="M-20 -268C-38 -264 -52 -258 -54 -238L-46 -190C-43 -168 -44 -156 -45 -142Q0 -130 45 -142C44 -156 43 -168 46 -190L54 -238C52 -258 38 -264 20 -268Z" fill={HOODIE} stroke={C.line} strokeWidth="3" strokeLinejoin="round" />
          <path d="M28 -264C44 -260 52 -254 52 -238L45 -190C42 -168 43 -156 44 -142Q34 -138 22 -137C30 -180 34 -220 28 -264Z" fill={HOODIE_DARK} opacity=".75" />
          <path d="M-45 -152Q0 -140 45 -152L45 -140Q0 -127 -45 -140Z" fill={HOODIE_DARK} stroke={C.line} strokeWidth="2.5" />
          <path d="M-34 -147v11M-22 -144v11M-10 -143v11M2 -142v11M14 -143v11M26 -144v11M37 -147v10" stroke={HOODIE} strokeWidth="2" />
          <path d="M-40 -176q14 8 26 2M36 -184q-14 10-24 6M-36 -212q8 6 18 5" stroke={HOODIE_DARK} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
        {/* Sling bag */}
        <g id="char-bag" stroke={C.line} strokeLinejoin="round">
          <path d="M-36 -262L40 -168" strokeWidth="13" fill="none" />
          <path d="M-36 -262L40 -168" stroke="#8a5a38" strokeWidth="8" fill="none" />
          <path d="M24 -178L66 -170 60 -118 16 -127Z" fill="#8a5a38" strokeWidth="3" />
          <path d="M24 -178L66 -170 63 -146 20 -154Z" fill="#a8744a" strokeWidth="2.5" />
          <path d="M38 -153l9 2-2 10-9-2z" fill="#e3b04b" strokeWidth="2" />
          <circle cx="27" cy="-163" r="5" fill="#f5b800" strokeWidth="1.8" />
        </g>
        <g className="char-head" id="char-head">
          <Limb d="M0 -262V-284" w={20} c={SKIN} o={4} />
          <path d="M-25 -304q-6 -2 -6 6 1 9 7 9zM25 -304q6 -2 6 6 -1 9 -7 9z" fill={SKIN} stroke={C.line} strokeWidth="2.5" />
          {/* Short faded nape under a messy top */}
          <path d="M-24 -306C-24 -284 -14 -274 0 -274 14 -274 24 -284 24 -306Z" fill="#5a3c2a" stroke={C.line} strokeWidth="2.5" />
          <path d="M-27 -296C-32 -318 -20 -330 -6 -329 -2 -334 6 -331 8 -328 22 -328 32 -314 27 -296 22 -290 18 -294 14 -288 8 -292 4 -286 -2 -289 -8 -285 -12 -292 -18 -289 -22 -290 -25 -292 -27 -296Z" fill={HAIR} stroke={C.line} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M-14 -320q6 8 4 20M4 -324q8 8 8 22M-4 -314q2 8 0 16" stroke="#4d3a30" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
        {/* Hood resting on the shoulders */}
        <path id="char-hood" d="M-31 -264C-34 -278 -18 -276 0 -272 18 -276 34 -278 31 -264 28 -242 12 -228 0 -224 -12 -228 -28 -242 -31 -264Z" fill="#268c5c" stroke={C.line} strokeWidth="3" strokeLinejoin="round" />
        <path d="M-22 -262Q0 -252 22 -262M0 -250V-228" stroke={HOODIE_DARK} strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
      </g>
      </g>
    </svg>
  );
}
