import { C, range } from "./draw";

/** Pavement, road and kerb. Joints run to the vanishing point at (800, 640). */
export default function Ground() {
  return (
    <svg id="layer-ground" className="world-svg" viewBox="0 0 1600 900" aria-hidden="true">
      <path d="M-800 722h3200v36H-800z" fill="#d9bc86" />
      <path d="M-800 722h3200v7H-800z" fill="#b8925c" opacity=".6" />
      <g id="steps" stroke={C.line} strokeWidth="2">
        <path d="M540 722h520v8H540z" fill={C.stoneLit} />
        <path d="M524 730h552v9H524z" fill={C.stone} />
        <path d="M504 739h592v11H504z" fill={C.stoneShade} />
      </g>
      <path d="M-800 752h3200v7H-800z" fill="#f0dcae" stroke={C.line} strokeWidth="2" />
      {/* Road runs down past the frame */}
      <path d="M-800 759h3200v900H-800z" fill="#9c8268" />
      <path d="M-800 759h3200v10H-800z" fill="#7c6450" opacity=".7" />
      {range(14).map((i) => {
        const x = -700 + i * 230;
        return <path key={i} d={`M${x} 812h112l-6 8h-114z`} fill="#f1dfb6" opacity={i % 4 === 2 ? 0.45 : 0.85} />;
      })}
      {/* Patches, cracks, a manhole and dust */}
      <path d="M250 792l130-6 40 12-60 14-124-4zM1120 856l190-8 70 20-110 22-180-8z" fill="#8a715a" />
      <path d="M470 900l40-26 34 4 30-20M1010 800l36 10 22-6 40 14M180 850l50 12 20-8" fill="none" stroke="#7c6450" strokeWidth="2.5" />
      <ellipse cx="1010" cy="850" rx="44" ry="9" fill="#7c6450" stroke={C.line} strokeWidth="2" />
      <path d="M976 850h68M984 845h52M984 855h52" stroke="#5f4b3c" strokeWidth="2" />
      <path d="M-800 900h3200v700H-800z" fill="#9c8268" />
      {/* Long evening shadow of the building */}
      <path d="M-800 722h3200v30H-800z" fill="#7a4a36" opacity=".16" />
    </svg>
  );
}
