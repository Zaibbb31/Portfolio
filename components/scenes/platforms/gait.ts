import { bodyY, footfallAt, FOOTFALLS, treadY } from "./route";

/** He is drawn smaller on the platforms than in the hall: the camera has pulled back. */
export const ACTOR = 0.82;
/** Drawing units per world unit: he is 9.2% of the stage wide, and 180 wide on paper. */
const K = 180 / (1600 * 0.092 * ACTOR);
const BONE = 70;
const REACH = BONE * 2 - 0.5;
const ANKLE = 14;

/** Poses the side view at world x. effort is 0 standing, 1 walking. dir -1 when scrolling back. */
export function createGait(svg: SVGSVGElement) {
  const part = (s: string) => svg.querySelector(s) as SVGGElement;
  const legs = (["near", "far"] as const).map((side) => {
    const g = part(`[data-leg=${side}]`);
    return { lines: [...g.children].slice(0, 2), shoe: g.children[2] };
  });
  const uppers = [...svg.querySelectorAll("[data-upper]")];
  const arms = [part("[data-arm=near]"), part("[data-arm=far]")];
  const shadow = part("[data-shadow]");

  return (x: number, camY: number, effort: number, dir: 1 | -1) => {
    const i = footfallAt(x);
    const at = (n: number) => FOOTFALLS[Math.min(Math.max(n, 0), FOOTFALLS.length - 1)];
    const s = (x - at(i).x) / (at(i + 1).x - at(i).x);

    const planted = (n: number) => ({ x: at(n).x, y: at(n).y, pitch: 0 });
    const swinging = (n: number, q: number) => {
      const a = at(n);
      const b = at(n + 2);
      const fx = a.x + (b.x - a.x) * q * q * (3 - 2 * q);
      // Going up, lift first and then reach. Going down, reach first and then drop.
      const rise = b.y < a.y ? 1 - (1 - q) ** 3 : q ** 3;
      const up = a.y + (b.y - a.y) * rise - 4 * q * (1 - q) * 13;
      const rest = treadY(fx);
      return { x: fx, y: rest + (up - rest) * effort, pitch: (q < 0.5 ? 26 : -10) * Math.sin(q * 2 * Math.PI) ** 2 * effort };
    };
    const here = s < 0.5 ? planted(i) : swinging(i, s - 0.5);
    const next = s < 0.5 ? swinging(i - 1, s + 0.5) : planted(i + 1);
    const feet = i % 2 ? [next, here] : [here, next];

    const local = feet.map((f) => ({ x: (f.x - x) * K * dir, y: (f.y - camY) * K, pitch: f.pitch * dir }));
    // Hips sit as high as both legs allow
    const slope = bodyY(x + 20) - bodyY(x - 20);
    const hip = Math.max(
      (bodyY(x) - camY) * K - 149,
      ...local.map((f) => f.y - ANKLE - Math.sqrt(Math.max(0, REACH * REACH - f.x * f.x))),
    );

    local.forEach((f, n) => {
      const ay = f.y - ANKLE;
      const dy = ay - hip;
      const d = Math.min(Math.hypot(f.x, dy), REACH);
      const bend = Math.sqrt(BONE * BONE - (d * d) / 4);
      const kx = f.x / 2 + (dy / d) * bend;
      const ky = hip + dy / 2 - (f.x / d) * bend;
      const line = `M0 ${hip.toFixed(1)}L${kx.toFixed(1)} ${ky.toFixed(1)} ${f.x.toFixed(1)} ${ay.toFixed(1)}`;
      for (const l of legs[n].lines) l.setAttribute("d", line);
      legs[n].shoe.setAttribute("transform", `translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${f.pitch.toFixed(1)} -8 -8)`);
    });

    const lean = effort * 2 + Math.max(-1, Math.min(1, (-slope * dir) / 26)) * 5;
    for (const u of uppers) u.setAttribute("transform", `translate(0 ${(hip + 138).toFixed(1)}) rotate(${lean.toFixed(1)} 0 -138)`);
    // Each arm swings with the opposite leg
    const swing = Math.max(-1, Math.min(1, (local[0].x - local[1].x) / 80)) * 24 * effort;
    arms[0].setAttribute("transform", `rotate(${swing.toFixed(1)} 0 -242)`);
    arms[1].setAttribute("transform", `rotate(${(-swing).toFixed(1)} 0 -246)`);
    shadow.setAttribute("transform", `translate(0 ${((treadY(x) - camY) * K).toFixed(1)})`);
  };
}
