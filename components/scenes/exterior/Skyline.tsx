import { range } from "./draw";

/** Hazy old-city roofline. No outlines at this distance. */
export default function Skyline() {
  return (
    <svg id="layer-skyline" className="world-svg" viewBox="0 0 1600 900" aria-hidden="true">
      <g fill="#d9a56c">
        <path d="M-400 730V520h70v-28h60v28h80v-60h16v-14h44v14h16v44h90v-30h74v46h60v-70h24v-12h40v12h20v50h100v-24h60v250z" />
        <path d="M1180 730V500h60v-36h80v22h40v-50h18v-16h46v16h18v64h80v-40h66v30h50v-56h90v40h80v-26h60v40h140v240z" />
        <path d="M60 520v-90q0-40 34-56 34 16 34 56v90zM92 376h4v-34h-4zM1476 500v-70q0-34 30-48 30 14 30 48v70zM1504 384h4v-30h-4z" />
      </g>
      <g fill="#c48a56">
        <path d="M-400 730V590h120v-30h90v30h70v140zM1440 730V580h70v-24h90v30h120v-20h130v164z" />
        {/* Rooftop water tanks, the true skyline of every Indian city */}
        <path d="M-240 560v-26h6v-30h44v30h6v26zM1534 556v-24h6v-28h40v28h6v24zM1680 566v-24h6v-28h40v28h6v24z" />
      </g>
      <g stroke="#b37a4b" strokeWidth="7" fill="none" strokeLinecap="round">
        <path d="M20 730Q34 560 12 452M1580 730Q1566 580 1592 470" />
        {range(7).map((i) => {
          const a = (-200 + i * 37) * (Math.PI / 180);
          const p = (x: number, y: number, r: number) =>
            `M${x} ${y}Q${(x + Math.cos(a) * r * 0.6).toFixed(1)} ${(y + Math.sin(a) * r * 0.6 - 16).toFixed(1)} ${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r * 0.7 + 14).toFixed(1)}`;
          return <path key={i} d={p(12, 452, 62) + p(1592, 470, 56)} />;
        })}
      </g>
    </svg>
  );
}
