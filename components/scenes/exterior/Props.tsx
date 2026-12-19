import { C, Limb, range } from "./draw";

/** Chai stall: cart, kettle, glasses, and the man who runs the economy. 330 x 330, ground on y = 322. */
export function ChaiCart() {
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <ellipse cx="170" cy="320" rx="158" ry="9" fill="#3b2418" opacity=".32" stroke="none" />
      {/* Poles and patched awning */}
      <path d="M44 300V70M288 300V70" strokeWidth="8" />
      <path d="M44 300V70M288 300V70" stroke="#a8744a" strokeWidth="4" />
      {/* Chaiwala */}
      <path d="M128 212v-52q2-26 34-26t34 26v52z" fill="#f4ecd8" />
      <path d="M138 206v-44M186 206v-44" stroke="#cbbf9f" strokeWidth="2" />
      <Limb d="M162 140v-16" w={13} c="#8d5a3a" />
      <path d="M144 104q0-20 18-20t18 20-18 24-18-24z" fill="#8d5a3a" />
      <path d="M143 106q-4-28 19-28t19 28q-6-12-19-12t-19 12z" fill="#2a201c" />
      <path d="M152 116q10-6 20 0-10 5-20 0z" fill="#2a201c" strokeWidth="1.5" />
      <path d="M178 136l20 10-8 24-16-20z" fill="#c23a2b" strokeWidth="2.5" />
      <g className="pour">
        <Limb d="M190 148L226 158 216 132" w={12} c="#f4ecd8" />
        <Limb d="M215 132L212 124" w={10} c="#8d5a3a" />
        <path d="M196 106h30l-3 20h-24z" fill="#d8d1c0" />
        <path d="M196 108l-9 5" strokeWidth="4" />
        <path className="tea" d="M187 114Q181 150 188 194" fill="none" stroke="#b06a32" strokeWidth="3.5" />
      </g>
      <Limb d="M132 152L122 182 138 200" w={12} c="#f4ecd8" />
      {/* Counter */}
      <path d="M30 212h272v16H30z" fill="#a8744a" />
      <path d="M38 228h256v66H38z" fill="#1b5a6b" />
      <path d="M38 228h256v8H38z" fill="#0f3e4b" stroke="none" opacity=".6" />
      <path d="M50 244h232v38H50z" fill="none" stroke="#f2e6cc" strokeWidth="2" />
      <text x="166" y="270" textAnchor="middle" fontSize="23" fontWeight="800" fill="#f5b800" stroke="none" style={{ fontFamily: "var(--font-sign)", fontStretch: "84%" }}>ज़रूरी चाय ₹10</text>
      {/* Stove, kettle, biscuit jars, glasses */}
      <path d="M50 198h54v14H50z" fill="#3a3733" />
      <path d="M56 198q-4-34 22-34t22 34z" fill="#c9c0ac" />
      <path d="M100 182l14-12M66 164q10-22 24 0M78 164v-5" fill="none" strokeWidth="4" />
      <path d="M62 200l5-8 5 8 6-9 5 9 6-8 4 8" fill="#f08a2c" stroke="none" />
      <path d="M234 176h24v36h-24zM262 170h26v42h-26z" fill="#e9dcb9" opacity=".95" />
      <path d="M234 170h24v8h-24zM262 163h26v9h-26z" fill="#c23a2b" />
      <path d="M238 190h16M238 198h16M238 206h16M266 184h18M266 194h18M266 204h18" stroke="#b07a3c" strokeWidth="5" />
      {[182, 199, 216].map((x) => <path key={x} d={`M${x} 194h12l-2 18h-8z`} fill="#c98a4a" strokeWidth="2" />)}
      <path d="M20 84L34 40H298L314 84Z" fill="#e8dcc0" />
      {range(5).map((i) => <path key={i} d={`M${40 + i * 54} 40h26l3 44h-32z`} fill="#b5382a" strokeWidth="1.5" />)}
      <path d={`M20 84${range(10).map(() => "q14.7 18 29.4 0").join("")}`} fill="#f2e6cc" />
      <path d="M214 46h30l4 24-32 2z" fill="#5f7f86" strokeWidth="2" strokeDasharray="5 3" />
      {/* Cycle wheels */}
      {[68, 264].map((x) => (
        <g key={x}>
          <circle cx={x} cy="294" r="27" fill="none" strokeWidth="8" />
          <circle cx={x} cy="294" r="20" fill="none" stroke="#8a8072" strokeWidth="2" />
          {range(6).map((i) => <path key={i} d={`M${x} 294l${(Math.cos((i * Math.PI) / 3) * 24).toFixed(1)} ${(Math.sin((i * Math.PI) / 3) * 24).toFixed(1)}`} stroke="#8a8072" strokeWidth="2" />)}
        </g>
      ))}
      <g className="steam" fill="none" stroke="#fffaf0" strokeWidth="7" strokeLinecap="round" opacity=".75">
        <path d="M76 154q-12-14 0-28t0-28" />
        <path d="M92 150q-10-12 0-24t0-24" />
      </g>
    </g>
  );
}

/** Flower seller under a frame of marigold strings. 260 x 250, ground on y = 240. */
export function FlowerSeller() {
  const strings = [34, 62, 90, 196, 222];
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <ellipse cx="130" cy="238" rx="122" ry="8" fill="#3b2418" opacity=".3" stroke="none" />
      <path d="M16 236V18h228v218" fill="none" strokeWidth="9" />
      <path d="M16 236V18h228v218" fill="none" stroke="#a8744a" strokeWidth="4.5" />
      {strings.map((x, s) => (
        <g key={x} className="garland" style={{ transformOrigin: `${x}px 18px`, animationDelay: `${-s * 0.7}s` }}>
          {range(9 + (s % 3)).map((i) => (
            <circle key={i} cx={x} cy={28 + i * 12} r="8" fill={["#ef8a1d", "#f5b800", "#fff3d6"][(i + s) % (s === 2 ? 3 : 2)]} strokeWidth="1.6" />
          ))}
        </g>
      ))}
      {/* Seller, sitting cross-legged */}
      <path d="M104 226q-2-62 14-76 24-14 46 0 16 16 16 76z" fill="#54407a" />
      <path d="M120 150q-12 34-14 60l18 4q0-40 18-70z" fill="#6f58a0" />
      <Limb d="M142 146v-14" w={12} c="#74472d" />
      <path d="M124 114q0-19 18-19t18 19-18 23-18-23z" fill="#74472d" />
      <path d="M121 142q-8-52 21-52t22 52q-8-10-6-28-18 0-28-10-2 24-9 38z" fill="#6f58a0" />
      <circle cx="142" cy="109" r="2.4" fill="#c23a2b" stroke="none" />
      <path d="M88 228q4-24 34-20l44 0q30-2 32 20z" fill="#463464" />
      <g className="thread">
        <Limb d="M166 160L180 190 154 200" w={11} c="#74472d" />
      </g>
      <Limb d="M118 162L106 190 132 200" w={11} c="#74472d" />
      <path d="M132 200q10 8 22 0" stroke="#ef8a1d" strokeWidth="9" fill="none" strokeLinecap="round" />
      {/* Baskets */}
      <path d="M22 208h64l-9 30H31zM186 212h58l-8 26h-42z" fill="#b07a3c" />
      <path d="M24 218h60M188 221h54" stroke="#7a4f24" strokeWidth="2.5" />
      {range(7).map((i) => <circle key={i} cx={28 + i * 9} cy={206 - (i % 2) * 5} r="8" fill={i % 3 ? "#ef8a1d" : "#f5b800"} strokeWidth="1.6" />)}
      {range(6).map((i) => <circle key={i} cx={192 + i * 9.5} cy={210 - (i % 2) * 5} r="7.5" fill={i % 2 ? "#d6436b" : "#f7c7d3"} strokeWidth="1.6" />)}
    </g>
  );
}

/** Station stray. Sits, wags, considers everyone. 100 x 100, ground on y = 94. */
export function Dog() {
  return (
    <g stroke={C.line} strokeWidth="3" strokeLinejoin="round">
      <ellipse cx="50" cy="93" rx="40" ry="5" fill="#3b2418" opacity=".3" stroke="none" />
      <path className="tail" d="M24 84Q4 82 8 62" fill="none" strokeWidth="11" strokeLinecap="round" />
      <path className="tail" d="M24 84Q4 82 8 62" fill="none" stroke="#c98f52" strokeWidth="6" strokeLinecap="round" />
      <path d="M20 92Q16 62 38 50L60 46Q66 62 64 92Z" fill="#c98f52" />
      <path d="M54 56q8 10 6 34h6q2-20-4-36z" fill="#f4e6c8" stroke="none" />
      <path d="M22 92q-2-24 14-24t14 24z" fill="#b87c42" />
      <path d="M52 92V66M64 92V64" strokeWidth="3" />
      <path d="M48 93h20v-5H48z" fill="#f4e6c8" strokeWidth="2.5" />
      <g className="dog-head">
        <path d="M42 34Q44 14 62 16 74 18 76 28L92 34Q94 42 86 44L70 48Q60 58 48 52 40 46 42 34Z" fill="#c98f52" />
        <path d="M76 30l16 5q1 7-7 9l-13 3q-4-8 4-17z" fill="#f4e6c8" strokeWidth="2" />
        <path d="M46 22L38 6 58 16ZM60 16L64 2 74 20Z" fill="#8a5a30" />
        <circle cx="70" cy="29" r="2.4" fill={C.line} stroke="none" />
        <path d="M88 33h6v5h-5z" fill={C.line} />
      </g>
    </g>
  );
}

export function Pigeon({ x, y, flip, d = 0 }: { x: number; y: number; flip?: boolean; d?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} stroke={C.line} strokeWidth="1.6" strokeLinejoin="round">
      <path d="M-2 0v5M3 0v5" stroke="#c23a2b" />
      <path d="M-18-4L-6-12Q4-16 10-8 10 0 0 1-8 1-18-4Z" fill="#8b929b" />
      <path d="M-14-5Q-4-12 4-7-2 0-14-5Z" fill="#6a717b" />
      <g className="peck" style={{ animationDelay: `${-d}s` }}>
        <path d="M5-9Q7-19 13-18 18-17 15-11 13-6 9-5Z" fill="#5d7a72" />
        <path d="M16-15l5 1-5 2z" fill="#e8dcc0" strokeWidth="1" />
      </g>
    </g>
  );
}

/** Overhead wires with birds and bunting, and a neem branch to frame the corner. */
export function Overhead() {
  return (
    <svg id="layer-overhead" className="overhead" viewBox="0 0 1600 260" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <g fill="none" stroke="#4a3426" strokeWidth="2.5">
        <path d="M-50 92Q600 168 1650 66M-50 112Q640 196 1650 90" />
      </g>
      {[[300, 124], [326, 127], [372, 131], [1180, 121], [1206, 118]].map(([x, y], i) => (
        <path key={x} d="M-9 0Q-4-12 4-11 10-15 12-9L8-4Q4 2-9 0l-9 6z" fill="#4a3426" transform={`translate(${x} ${y}) scale(${i % 2 ? -1 : 1} 1)`} />
      ))}
    </svg>
  );
}

export function Branch() {
  const leaf = (x: number, y: number, r: number, s = 1) => `translate(${x} ${y}) rotate(${r}) scale(${s})`;
  const sprigs: [number, number, number, number][] = [
    [60, 96, 70, 1], [120, 118, 80, 1.1], [180, 128, 62, 1], [240, 132, 84, 1.15], [300, 126, 60, 0.95], [350, 112, 40, 0.9], [90, 60, 100, 1], [20, 120, 95, 1.1], [270, 92, 30, 0.8],
  ];
  return (
    <svg id="layer-branch" className="branch" viewBox="0 0 420 260" aria-hidden="true">
      <path d="M-20 30Q120 90 250 104T390 92M60 66Q80 90 64 120M180 98Q190 120 182 140" fill="none" stroke="#3b2a20" strokeWidth="9" strokeLinecap="round" />
      {sprigs.map(([x, y, r, s], k) => (
        <g key={k} transform={leaf(x, y, r, s)}>
          <path d="M0 0Q50 4 96-4" stroke="#33442c" strokeWidth="3" fill="none" />
          {range(7).map((i) => (
            <g key={i} fill={(i + k) % 3 ? "#4c6138" : "#6b7f42"}>
              <path d={`M${12 + i * 12} 1q4-20 18-24 0 16-18 24zM${12 + i * 12} 3q8 16 22 18-4-14-22-18z`} />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
