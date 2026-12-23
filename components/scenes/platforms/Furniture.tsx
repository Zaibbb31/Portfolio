import { STATION_BOARD } from "@/data/site";
import Clock from "../exterior/Clock";
import { C, Limb, range } from "../exterior/draw";

/*
  Everything that stands about on an Indian platform. Each piece is drawn in its own small box
  with the ground near the bottom edge, and placed with <Prop>.
*/
const sign = { fontFamily: "var(--font-sign)", fontStretch: "84%" };
const SKIN = ["#8d5a3a", "#a56c45", "#74472d", "#b57f55"];
const HAIR = "#231814";

const Shadow = ({ x, y, r }: { x: number; y: number; r: number }) => <ellipse cx={x} cy={y} rx={r} ry="6" fill="#3b2418" opacity=".3" stroke="none" />;

interface SignProps { x: number; y: number; size: number; fill?: string; hi?: boolean; children: React.ReactNode }
function Sign({ x, y, size, fill = "#15120e", hi, children }: SignProps) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="800" fill={fill} stroke="none" lang={hi ? "hi" : undefined} style={sign}>
      {children}
    </text>
  );
}

/** Betel stains. No platform is complete without them. */
export function Paan({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M-9-14Q-2-24 6-15 16-12 9-3 10 4 6 5L5 20 2 6Q-2 8-4 4L-6 28-8 3Q-18-4-9-14ZM15-20a2.5 2.5 0 1 1 .1 0zM-17 8a2 2 0 1 1 .1 0zM14 11a2 2 0 1 1 .1 0z"
      fill="#8e2a1a"
      opacity=".68"
      stroke="none"
    />
  );
}

/** 300 x 190, ground on y = 182. */
export function WaterTaps() {
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <ellipse cx="160" cy="184" rx="148" ry="6" fill="#7fa3a6" opacity=".7" stroke="none" />
      <path d="M10 6h280v46H10z" fill="#1b5aa0" />
      <Sign x={150} y={26} size={19} fill="#fff" hi>पीने का पानी</Sign>
      <Sign x={150} y={45} size={17} fill="#fff">DRINK WATER. TAKE BREAKS.</Sign>
      <path d="M18 52h264v84H18z" fill="#eef0e6" />
      <path d={range(10).map((i) => `M${44 + i * 24} 52v84`).join("") + "M18 73h264M18 94h264M18 115h264"} stroke="#b9c3bd" strokeWidth="1.5" />
      <path d="M18 94h264v21H18z" fill="#5c9aa5" opacity=".5" stroke="none" />
      <path d="M8 134h284v14H8z" fill="#cfd4cc" />
      <path d="M18 148h264v34H18z" fill="#a9b0a6" />
      {[58, 120, 182, 244].map((x, i) => (
        <g key={x}>
          <path d={`M${x - 4} 84h8v10h13v13h-7v-6h-14zM${x - 8} 79h16`} fill="#c9a24a" strokeWidth="2" />
          {i !== 2 && <path className="drip" style={{ animationDelay: `${-i * 0.55}s` }} d={`M${x + 13} 108q5 7 0 10-5-3 0-10z`} fill="#6fb3d0" stroke="none" />}
          {i === 2 && <path d={`M${x + 11} 107h5v28h-5z`} fill="#9ccbdc" stroke="none" />}
        </g>
      ))}
      <path d="M184 112h22l-3 22h-16z" fill="#d8d1c0" strokeWidth="2" />
      <Paan x={40} y={160} s={0.7} />
      <path d="M30 182q8-14 24-10t18 10" fill="#5d7444" stroke="none" opacity=".7" />
    </g>
  );
}

/** The machine that tells your weight and your future on one cardboard ticket. 120 x 240, ground on y = 232. */
export function WeighingMachine() {
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <Shadow x={62} y={233} r={54} />
      <path d="M18 218h92v14H18z" fill="#4a4541" />
      <path d="M28 92h64v128H28z" fill="#c23a2b" />
      <path d="M28 92h14v128H28z" fill="#8f1d1c" stroke="none" />
      <circle cx="60" cy="54" r="48" fill="#c23a2b" />
      <circle cx="60" cy="54" r="35" fill="#fff2c2" />
      <path d="M60 54L34 78A35 35 0 0 1 36 29zM60 54L86 78A35 35 0 0 0 84 29z" fill="#5c9aa5" strokeWidth="2" />
      <circle cx="60" cy="54" r="12" fill="#f5b800" strokeWidth="2" />
      {range(14).map((i) => {
        const a = (i / 14) * Math.PI * 2;
        return <circle key={i} className="bulb" style={{ animationDelay: `${(i % 4) * -0.3}s` }} cx={(60 + Math.cos(a) * 41.5).toFixed(1)} cy={(54 + Math.sin(a) * 41.5).toFixed(1)} r="4" fill={["#f5b800", "#7ad08a", "#ff9470", "#9ccbdc"][i % 4]} strokeWidth="1.2" />;
      })}
      <path d="M40 112h40v34H40z" fill="#f2e6cc" strokeWidth="2" />
      <Sign x={60} y={127} size={13}>PAGE</Sign>
      <Sign x={60} y={141} size={12} fill="#6b1f24">WEIGHT</Sign>
      <path d="M46 160h28v8H46zM50 184h20v14H50z" fill="#2c1c16" strokeWidth="2" />
      <Sign x={60} y={179} size={11} fill="#f2e6cc">₹2 ONLY</Sign>
    </g>
  );
}

const PACKETS = ["#c23a2b", "#1b5aa0", "#f5b800", "#1e7a4f", "#ef8a1d", "#54407a"];

/** 380 x 270, ground on y = 262. */
export function FoodStall() {
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <Shadow x={190} y={263} r={178} />
      <path d="M24 60h332v200H24z" fill="#1b4f72" />
      <path d="M36 72h308v102H36z" fill="#3a2a20" />
      <path d="M36 72h308v102H36z" fill="#ffdf9a" opacity=".26" stroke="none" />
      <path d="M36 104h118M36 138h118M256 104h88M256 138h88" stroke="#a8744a" strokeWidth="5" />
      {range(8).map((i) => <path key={i} d={`M${42 + i * 14} 102V84l3-4v-4h5v4l3 4v18z`} fill="#9ccbdc" strokeWidth="1.5" />)}
      {range(8).map((i) => <path key={i} d={`M${41 + i * 14} 136v-20h11v20z`} fill={PACKETS[(i * 2 + 1) % 6]} strokeWidth="1.5" />)}
      {range(5).map((i) => <path key={i} d={`M${260 + i * 17} 102V82h13v20z`} fill={PACKETS[(i + 2) % 6]} strokeWidth="1.5" />)}
      {range(4).map((i) => <path key={i} d={`M${260 + i * 21} 136v-19h17v19zM${262 + i * 21} 117v-5h13v5z`} fill={i % 2 ? "#e9dcb9" : "#d8a860"} strokeWidth="1.5" />)}
      {/* Man in charge */}
      <path d="M176 178v-34q3-20 28-20t28 20v34z" fill="#f4ecd8" />
      <path d="M190 126l14 14 14-14" fill="none" strokeWidth="2" />
      <Limb d="M204 126v-8" w={12} c={SKIN[1]} />
      <path d="M188 102q0-18 16-18t16 18-16 22-16-22z" fill={SKIN[1]} />
      <path d="M186 101q-2-24 18-24t18 24q-6-10-18-10t-18 10z" fill={HAIR} />
      <path d="M195 112q9-6 18 0-9 4-18 0z" fill={HAIR} strokeWidth="1" />
      <path d="M197 103h1M210 103h1" strokeWidth="4" strokeLinecap="round" />
      {/* Strips of chips hanging from the awning */}
      {[50, 72, 94, 290, 312, 334].map((x, s) => (
        <g key={x} className="garland" style={{ transformOrigin: `${x}px 60px`, animationDelay: `${-s * 0.8}s` }}>
          {range(4).map((i) => <path key={i} d={`M${x - 9} ${62 + i * 19}h18v17h-18z`} fill={PACKETS[(s + i * (s % 2)) % 6]} strokeWidth="1.5" />)}
          {range(4).map((i) => <path key={i} d={`M${x - 5} ${70 + i * 19}h10`} stroke="#fff6dc" strokeWidth="3.5" />)}
        </g>
      ))}
      {/* Counter: kettle, glasses, samosas under glass */}
      <path d="M14 172h352v14H14z" fill="#a8744a" />
      <path d="M112 172q-3-28 18-28t18 28zM146 160l12-10M122 144q8-13 16 0" fill="#c9c0ac" strokeWidth="2.5" />
      {[164, 177].map((x) => <path key={x} d={`M${x} 158h10l-2 14h-6z`} fill="#c98a4a" strokeWidth="1.6" />)}
      <path d="M230 144h66v28h-66z" fill="#dfeeee" opacity=".8" />
      {range(6).map((i) => <path key={i} d={`M${234 + i * 10} 171l5-10 5 10z`} fill="#d89a3a" strokeWidth="1.4" />)}
      <path d="M36 194h308v56H36z" fill="#f2e6cc" />
      <Sign x={190} y={218} size={20} fill="#6b1f24" hi>चाय · समोसा · बिस्कुट</Sign>
      <Sign x={190} y={241} size={16}>CLEAR PRICES · NO HIDDEN FEES</Sign>
      <path d="M4 60L22 14h336l18 46z" fill="#f2e6cc" />
      {range(7).map((i) => <path key={i} d={`M${26 + i * 50} 14h25l2 46h-29z`} fill="#c23a2b" strokeWidth="1.5" />)}
      <path d="M96 20h188v34H96z" fill={C.sign} />
      <Sign x={190} y={45} size={25} hi>जन आहार</Sign>
      <g className="steam" fill="none" stroke="#fffaf0" strokeWidth="5" strokeLinecap="round" opacity=".7"><path d="M130 138q-8-9 0-18t0-18" /></g>
    </g>
  );
}

/** 220 x 130, ground on y = 124. */
export function FireBuckets() {
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <Shadow x={110} y={124} r={96} />
      <path d="M20 124V20M200 124V20M14 24h192" strokeWidth="9" />
      <path d="M20 124V20M200 124V20M14 24h192" stroke="#c23a2b" strokeWidth="4" />
      <path d="M70 2h80v20H70z" fill="#c23a2b" />
      <Sign x={110} y={18} size={16} fill="#fff">FIRE</Sign>
      {[48, 90, 132, 174].map((x) => (
        <g key={x}>
          <path d={`M${x - 14} 48q14-38 28 0`} fill="none" strokeWidth="2.5" />
          <path d={`M${x - 18} 48h36l-7 42h-22z`} fill="#c23a2b" />
          <path d={`M${x - 18} 48h36l-1 7h-34z`} fill="#d9b98a" strokeWidth="2" />
          <Sign x={x} y={78} size={14} fill="#fff">SAND</Sign>
        </g>
      ))}
    </g>
  );
}

/** 130 x 110, ground on y = 104. */
export function Bins() {
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <Shadow x={65} y={104} r={58} />
      <path d="M6 104V30M124 104V30M6 36h118" strokeWidth="6" />
      {([[12, "#1e7a4f", "WET"], [70, "#1b5aa0", "DRY"]] as const).map(([x, c, t]) => (
        <g key={t}>
          <path d={`M${x} 40h48l-6 56h-36z`} fill={c} />
          <path d={`M${x - 3} 34h54v9h-54z`} fill={c} />
          <Sign x={x + 24} y={64} size={14} fill="#fff">USE ME</Sign>
          <Sign x={x + 24} y={80} size={13} fill="#fff">{t}</Sign>
        </g>
      ))}
      <path d="M20 34l6-13 10 4 4-8 12 17zM86 34l10-9 12 9z" fill="#f2e6cc" strokeWidth="2" />
      <path d="M108 104l10-5 6 5zM60 104h9l-2-8h-5z" fill="#fff6dc" strokeWidth="1.6" />
    </g>
  );
}

interface SitterProps { x: number; shirt: string; legs: string; skin: string; children?: React.ReactNode }
/** Someone on a bench, facing us, seat at y = 100. */
function Sitter({ x, shirt, legs, skin, children }: SitterProps) {
  return (
    <g transform={`translate(${x} 0)`}>
      <Limb d="M-10 102L-13 128 -12 156M10 102L13 128 12 156" w={13} c={legs} />
      <path d="M-24 162q0-9 12-9h5v9zM24 162q0-9-12-9H7v9z" fill="#3a2a20" strokeWidth="2" />
      <path d="M-22 108V66q2-16 22-16t22 16v42z" fill={shirt} />
      <Limb d="M0 52v-8" w={10} c={skin} />
      <path d="M-13 28q0-16 13-16t13 16-13 19-13-19z" fill={skin} />
      {children}
    </g>
  );
}
const face = <path d="M-5 29h1M5 29h1" strokeWidth="3.5" strokeLinecap="round" />;

/** Grandfather, mother and child, and a man who has been here since the last train. 330 x 172, ground on y = 164. */
export function Bench() {
  return (
    <g stroke={C.line} strokeWidth="2.6" strokeLinejoin="round">
      <Shadow x={165} y={165} r={154} />
      <path d="M26 164V58M304 164V58" strokeWidth="9" />
      <path d="M12 58h306v12H12zM12 78h306v12H12z" fill="#8f9b94" />
      <Sign x={268} y={88} size={10}>DONATED</Sign>
      <path d="M8 100h314v13H8z" fill="#b4beb6" />
      <Sitter x={66} shirt="#f4ecd8" legs="#ece2cb" skin={SKIN[0]}>
        <path d="M-15 25q0-18 15-18t15 18q-6-8-15-8t-15 8z" fill="#f2e6cc" />
        {face}
        <path d="M-9 28h8v6h-8zM1 28h8v6H1z" fill="none" strokeWidth="1.8" />
        <path d="M-7 39q7-5 14 0-7 5-14 0z" fill="#d8cdb4" strokeWidth="1" />
        <path d="M-40 62L0 70 40 62V104L0 112-40 104z" fill="#fff6dc" strokeWidth="2" />
        <path d="M0 70v42" strokeWidth="1.5" />
        <Sign x={-19} y={78} size={8}>KERNING</Sign>
        <Sign x={20} y={78} size={8}>TIMES</Sign>
        <path d="M-34 84l28 6M-34 91l28 6M-34 98l28 5M6 90l28-6M6 97l14-3" stroke="#8a8072" strokeWidth="1.8" />
        <path d="M25 83l9-2v15l-9 2z" fill="#8a8072" stroke="none" />
      </Sitter>
      <Sitter x={160} shirt="#d89a3a" legs="#a23a5c" skin={SKIN[3]}>
        <path d="M-15 46Q-20 8 0 8T15 46Q12 38 13 24 2 22 0 15-2 22-13 24-12 38-15 46Z" fill={HAIR} />
        {face}
        <circle cy="20" r="2" fill="#c23a2b" stroke="none" />
        <path d="M-5 38q5 4 10 0" fill="none" strokeWidth="1.8" />
        <path d="M-24 106Q-22 62-8 52L22 92v18L-26 132z" fill="#b84a6c" />
        <path d="M-26 132L22 110v6l-46 22z" fill="#e3b04b" strokeWidth="1.5" />
      </Sitter>
      <g transform="translate(206 42) scale(.68)">
        <Sitter x={0} shirt="#5c9aa5" legs="#4b6288" skin={SKIN[3]}>
          <path d="M-14 27q-2-20 14-20t14 20q-8-9-28 0z" fill={HAIR} />
          {face}
          <path d="M-5 37q5 6 10 0z" fill="#fff" strokeWidth="1.6" />
          <path d="M20 66l12-16 8 6-14 22z" fill="#5c9aa5" />
          <path d="M36 44l10-26" strokeWidth="3" />
          <circle cx="48" cy="10" r="11" fill="#ff9470" />
        </Sitter>
      </g>
      <Sitter x={268} shirt="#3d5f78" legs="#5a5a63" skin={SKIN[2]}>
        <g transform="rotate(16 0 46)">
          <path d="M-14 27q-2-20 14-20t14 20q-8-9-28 0z" fill={HAIR} />
          <path d="M-8 30q3 3 6 0M3 30q3 3 6 0" fill="none" strokeWidth="2" />
          <path d="M-6 37q6-4 12 0-6 4-12 0z" fill={HAIR} strokeWidth="1" />
        </g>
        <path d="M-22 78q22 18 44 0v14q-22 14-44 0z" fill="#2f4a5e" />
        <path className="zzz" d="M24 16h9l-9 10h9M38 2h7l-7 8h7" fill="none" stroke="#fffaf0" strokeWidth="2.5" />
      </Sitter>
    </g>
  );
}

/** A family camped on its own luggage. 300 x 170, ground on y = 160. */
export function Family() {
  return (
    <g stroke={C.line} strokeWidth="2.8" strokeLinejoin="round">
      <path d="M4 154h292l-14 12H18z" fill="#c9703c" />
      <path d="M22 160h252" stroke="#f2e6cc" strokeWidth="2.5" strokeDasharray="12 8" />
      <path d="M180 156v-60h94v60z" fill="#8f2f2c" />
      <path d="M196 96v60M258 96v60M214 96v-9h26v9" fill="none" />
      <path d="M190 96V66h74v30z" fill="#3d5f78" />
      <path d="M198 66q6-34 32-30 26-2 28 30z" fill="#54407a" />
      <path d="M220 38q8-14 18 0" fill="none" strokeWidth="5" />
      <path d="M18 156q-4-36 26-50t36 50z" fill="#d8cdb4" />
      <path d="M26 128q22 8 48-4M22 144q30 8 56-2" fill="none" stroke="#a98657" />
      {/* Father on the steel trunk */}
      <path d="M90 156v-36h70v36z" fill="#5f7f86" />
      <path d="M90 132h70M120 132v8h10v-8" strokeWidth="2" />
      <Limb d="M112 118L98 130 100 152M136 118L148 132 146 152" w={12} c="#4a4a52" />
      <path d="M102 122V78q2-16 22-16t22 16v44z" fill="#a9c0cf" />
      <Limb d="M124 64v-8" w={10} c={SKIN[1]} />
      <path d="M111 40q0-16 13-16t13 16-13 19-13-19z" fill={SKIN[1]} />
      <path d="M109 39q-2-20 15-20t15 20q-8-9-30 0z" fill={HAIR} />
      <path d="M119 41h1M129 41h1" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M116 49q8-5 16 0-8 4-16 0z" fill={HAIR} strokeWidth="1" />
      <Limb d="M144 76L158 96 140 100" w={9} c="#b9cedb" />
      <path d="M130 88h12v19h-12z" fill="#1f2b27" strokeWidth="2" />
      {/* Grandmother with the tiffin */}
      <path d="M34 156q-4-46 20-54 26 4 26 54z" fill="#f4ecd8" />
      <path d="M40 84q0-22 17-22t17 24q4 26-2 34l-28-2q-6-14-4-34z" fill="#f4ecd8" />
      <path d="M47 84q0-13 10-13t10 13-10 16-10-16z" fill={SKIN[0]} />
      <path d="M53 85h1M61 85h1" strokeWidth="3" strokeLinecap="round" />
      <path d="M66 156v-34h22v34z" fill="#c9c0ac" />
      <path d="M66 133h22M66 144h22M70 122q7-12 14 0" fill="none" strokeWidth="2" />
    </g>
  );
}

/** Painted concrete name board, three scripts and a height above sea level. 540 x 300, ground on y = 292. */
export function StationBoard() {
  return (
    <g stroke={C.line} strokeWidth="4" strokeLinejoin="round">
      <Shadow x={270} y={293} r={230} />
      <path d="M70 292V60h24v232zM446 292V60h24v232z" fill="#d8cdb4" />
      <path d="M70 250h24v42H70zM446 250h24v42h-24z" fill="#15120e" />
      <path d="M10 36Q270-6 530 36V212H10z" fill={C.sign} strokeWidth="5" />
      <path d="M22 46Q270 8 518 46V200H22z" fill="none" stroke="#15120e" strokeWidth="4" />
      <Sign x={270} y={80} size={42} hi>{STATION_BOARD.hindi}</Sign>
      <Sign x={270} y={128} size={48}>{STATION_BOARD.english}</Sign>
      <text x="270" y="166" textAnchor="middle" fontSize="26" fontWeight="700" fill="#15120e" stroke="none" lang="ur" direction="rtl" style={{ fontFamily: "var(--font-urdu)" }}>{STATION_BOARD.urdu}</text>
      <Sign x={270} y={193} size={17}>{STATION_BOARD.altitude}</Sign>
      <path d="M10 196l14 2-4 14H10zM530 36l-22-3 6 14 16 3zM300 212l8-9 12 9z" fill="#7a3d1e" stroke="none" />
      <path d="M60 292q4-22 14-24-2 14 2 24zM476 292q0-20 12-26 0 14 4 26z" fill="#5d7444" strokeWidth="2" />
    </g>
  );
}

/** Mail bags and parcels on a hand barrow. 320 x 170, ground on y = 162. */
export function Parcels() {
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <Shadow x={150} y={163} r={140} />
      <path d="M32 116V70h70v46zM102 116V56h76v60z" fill="#b59a5a" />
      <path d="M32 92h70M66 70v46M102 84h76M140 56v60" stroke="#7a4f24" strokeWidth="2.5" />
      <path d="M178 116q-8-54 20-60l4-12h14l4 12q32 8 24 60z" fill="#d8cdb4" />
      <path d="M196 56h28" strokeWidth="4" />
      <Sign x={211} y={88} size={19} fill="#c23a2b" hi>डाक</Sign>
      <Sign x={211} y={105} size={14} fill="#c23a2b">RMS</Sign>
      <path d="M50 70q-4-34 16-40l4-10h12l2 10q26 6 22 40z" fill="#e6dabb" />
      <path d="M106 56l8-34h54l6 34z" fill="#8a5a38" />
      <path d="M118 28h40v16h-40z" fill="#fff6dc" strokeWidth="2" />
      <Sign x={138} y={40} size={11}>FRAGILE UI</Sign>
      <path d="M14 116h246v12H14zM258 122l50-38" fill="#4a4541" strokeWidth="6" />
      {[62, 206].map((x) => (
        <g key={x}>
          <circle cx={x} cy="140" r="22" fill="#6a4128" />
          <circle cx={x} cy="140" r="6" fill="#c9c0ac" />
          <path d={`M${x} 118v44M${x - 22} 140h44`} strokeWidth="2.5" />
        </g>
      ))}
    </g>
  );
}

/** 80 x 150, ground on y = 144. */
export function LetterBox() {
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <Shadow x={42} y={144} r={34} />
      <path d="M12 130h56v14H12z" fill="#15120e" />
      <path d="M16 130V36h48v94z" fill="#c23a2b" />
      <path d="M16 130V36h11v94z" fill="#8f1d1c" stroke="none" />
      <path d="M10 36q4-26 30-28 26 2 30 28z" fill="#c23a2b" />
      <path d="M26 46h28v7H26z" fill="#15120e" />
      <path d="M24 62h32v30H24z" fill="#f2e6cc" strokeWidth="2" />
      <Sign x={40} y={76} size={13} fill="#c23a2b" hi>डाक</Sign>
      <Sign x={40} y={88} size={9}>LETTERS</Sign>
    </g>
  );
}

/** Guard in whites, green flag out. 110 x 210, ground on y = 204. */
export function Guard() {
  return (
    <g stroke={C.line} strokeWidth="2.8" strokeLinejoin="round">
      <Shadow x={50} y={204} r={38} />
      <path d="M32 112h36v86H54l-4-60-4 60H32z" fill="#f4ecd8" />
      <path d="M26 204q0-10 12-10h9v10zM53 204v-10h9q12 0 12 10z" fill="#231814" strokeWidth="2" />
      <path d="M26 118V72q3-16 24-16t24 16v46z" fill="#fffaf0" />
      <path d="M50 58v60M28 106h44" strokeWidth="2" />
      <path d="M34 72h10v9H34zM56 72h10v9H56z" fill="#f4ecd8" strokeWidth="1.6" />
      <Limb d="M50 58v-8" w={10} c={SKIN[2]} />
      <path d="M36 32q0-16 14-16t14 16-14 20-14-20z" fill={SKIN[2]} />
      <path d="M44 34h1M55 34h1" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M42 43q8-5 16 0-8 4-16 0z" fill={HAIR} strokeWidth="1" />
      <path d="M32 26q0-18 18-18t18 18zM30 26h40v5H30z" fill="#fffaf0" />
      <path d="M33 22h34" stroke="#15120e" strokeWidth="4" />
      <Limb d="M28 74L20 100 30 120" w={10} c="#fffaf0" />
      <g className="flag-arm">
        <Limb d="M72 72L90 56" w={10} c="#fffaf0" />
        <path d="M92 62V14" strokeWidth="4" />
        <path className="flag" d="M92 14q12-7 24 0t24 0v26q-12 7-24 0t-24 0z" fill="#1e9a5a" />
      </g>
    </g>
  );
}

/** Starter signal. Red until the train is cleared to leave. 70 x 430, ground on y = 424. */
export function Signal() {
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <path d="M30 424V90h10v334z" fill="#c9c0ac" />
      <path d="M20 424v-18h30v18zM30 150h10v30H30zM30 210h10v30H30z" fill="#15120e" />
      <path d="M50 406V130M62 406V130M50 150h12M50 190h12M50 230h12M50 270h12M50 310h12M50 350h12" strokeWidth="2.5" fill="none" />
      <path d="M14 8h42v96q-21 10-42 0z" fill="#15120e" />
      <circle className="lamp-go" cx="35" cy="30" r="13" fill="#123f29" />
      <circle className="lamp-stop" cx="35" cy="74" r="13" fill="#4a1512" />
      <path d="M18 28q17-20 34 0M18 72q17-20 34 0" fill="none" stroke="#3a3733" strokeWidth="5" />
      <path d="M20 116h30v22H20z" fill="#f2e6cc" strokeWidth="2" />
      <Sign x={35} y={133} size={15}>S-31</Sign>
    </g>
  );
}

/** Ceiling fan on a long rod. 150 x 80. */
export function PlatformFan() {
  return (
    <g stroke={C.line} strokeWidth="2.6" strokeLinejoin="round">
      <path d="M75 0v50" strokeWidth="5" />
      <g className="platform-blades"><path d="M75 58L6 53v9zM75 58l69-5v9z" fill="#6a4128" /></g>
      <path d="M62 50h26l-5 16H67z" fill="#e8dcc0" />
    </g>
  );
}

/** Two-faced platform clock, running on the visitor's own time. 100 x 130. */
export function PlatformClock() {
  return (
    <g>
      <path d="M50 0v40" stroke={C.line} strokeWidth="7" />
      <g transform="translate(-750 -116)"><Clock /></g>
    </g>
  );
}

/** Old lineman's friend: three crows on a wire. 120 x 30. */
export function Crows() {
  return (
    <g fill="#2b2522">
      {[14, 46, 94].map((x, i) => <path key={x} d="M-13 0Q-5-16 6-15 14-20 17-12L11-6Q4 2-13 0l-10 8z" transform={`translate(${x + 8} 24) scale(${i === 1 ? -1 : 1} 1)`} />)}
    </g>
  );
}
