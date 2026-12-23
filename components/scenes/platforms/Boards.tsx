import type { Board } from "@/data/boards";
import { HOARDINGS } from "@/data/boards";
import { C, range } from "../exterior/draw";
import { BRIDGES } from "./route";

const sign = { fontFamily: "var(--font-sign)", fontStretch: "84%" };
const PAINT: Record<Board["paint"], { back: string; ink: string; band: string; bandInk: string }> = {
  yellow: { back: C.sign, ink: "#15120e", band: "#15120e", bandInk: C.sign },
  blue: { back: "#1b4f8f", ink: "#fffaf0", band: "#fffaf0", bandInk: "#143a6b" },
  maroon: { back: "#7a2b29", ink: "#fbe9bf", band: C.sign, bandInk: "#15120e" },
  green: { back: "#1e6a4a", ink: "#fffaf0", band: C.sign, bandInk: "#15120e" },
  cream: { back: "#f7ecd0", ink: "#7a2b29", band: "#7a2b29", bandInk: "#fbe9bf" },
};

/** The painted face of a board, 440 x 216. */
export function BoardFace({ board }: { board: Board }) {
  const { back, ink, band, bandInk } = PAINT[board.paint];
  const [first, second] = board.lines;
  return (
    <g stroke={C.line} strokeLinejoin="round">
      <path d="M0 0h440v216H0z" fill={back} strokeWidth="5" />
      <path d="M8 8h424v200H8z" fill="none" stroke={ink} strokeWidth="2.5" opacity=".7" />
      <path d="M8 164h424v44H8z" fill={band} stroke="none" />
      <g stroke="none" textAnchor="middle" fontWeight="800" fill={ink} style={sign}>
        <text x="220" y="40" fontSize="24" lang="hi">{board.hindi}</text>
        {second ? (
          <>
            <text x="220" y="94" fontSize="52">{first}</text>
            <text x="220" y="148" fontSize="52">{second}</text>
          </>
        ) : (
          <text x="220" y="126" fontSize="66">{first}</text>
        )}
        <text x="220" y="194" fontSize="23" fontWeight="700" fill={bandInk}>{board.rule}</text>
      </g>
      {[[15, 15], [425, 15], [15, 157], [425, 157]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#c9c0ac" strokeWidth="1.5" />)}
    </g>
  );
}

/** A hoarding on two lattice legs that stand behind the far platform. x is its middle, y its top edge. */
function Hoarding({ x, y, board }: { x: number; y: number; board: Board }) {
  const foot = 640 - y;
  const bays = Math.floor((foot - 216) / 70);
  return (
    <g transform={`translate(${x - 220} ${y})`} stroke={C.line} strokeLinejoin="round">
      {[90, 350].map((leg) => (
        <g key={leg} fill="none" stroke="#5a4a3e">
          <path d={`M${leg - 13} 200V${foot}M${leg + 13} 200V${foot}`} strokeWidth="6" />
          <path d={range(bays).map((n) => `M${leg - 13} ${222 + n * 70}l26 70M${leg + 13} ${222 + n * 70}l-26 70`).join("")} strokeWidth="2.5" />
        </g>
      ))}
      <BoardFace board={board} />
      {/* Walkway for the painter, and lamps that light the face */}
      <path d="M-14 216h468v9H-14z" fill="#5a4a3e" strokeWidth="2.5" />
      {[80, 220, 360].map((lamp) => (
        <g key={lamp}>
          <path d={`M${lamp} 0v-22h16`} fill="none" strokeWidth="4" />
          <path d={`M${lamp + 8} -26h22l5 13h-32z`} fill="#fbe9bf" strokeWidth="2.5" />
        </g>
      ))}
    </g>
  );
}

/*
  Three per bridge, clear of the stairs, the roofs and the trains: one low where he starts to climb,
  one high beside the bridge (the climb on the first, the way down on the second), one low where he comes down.
*/
const LOW = { out: 336, y: 145 };
const HIGH = { out: 626, y: -215 };

export function Hoardings() {
  return (
    <g>
      {BRIDGES.map(({ up, down }, i) => {
        const [climb, top, arrive] = HOARDINGS[i];
        return (
          <g key={up.x}>
            <Hoarding x={i ? down.x - HIGH.out : up.x + HIGH.out} y={HIGH.y} board={top} />
            <Hoarding x={up.x + LOW.out} y={LOW.y} board={climb} />
            <Hoarding x={down.x - LOW.out} y={LOW.y} board={arrive} />
          </g>
        );
      })}
    </g>
  );
}
