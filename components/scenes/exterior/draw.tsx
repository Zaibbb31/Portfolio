/** Shared drawing helpers. World units are 1600 x 900 with the vanishing point at (800, 640). */
export const C = {
  line: "#3b2a20",
  stone: "#e6cf9f",
  stoneLit: "#f3e0b4",
  stoneShade: "#c9a972",
  stoneDeep: "#a78350",
  brick: "#a4513a",
  brickShade: "#843c2c",
  dark: "#2c1c16",
  iron: "#1f2b27",
  teak: "#6a4128",
  sign: "#f5b800",
  louvre: "#4e7268",
};

/** Four-centred pointed arch, the basic unit of the whole building. */
export function arch(cx: number, w: number, base: number, spring: number, apex: number) {
  const h = w / 2;
  const r = spring - apex;
  return `M${cx - h} ${base}V${spring}C${cx - h} ${spring - r * 0.62} ${cx - h * 0.5} ${apex + r * 0.2} ${cx} ${apex}C${cx + h * 0.5} ${apex + r * 0.2} ${cx + h} ${spring - r * 0.62} ${cx + h} ${spring}V${base}Z`;
}

/** Round limb with a soot outline: one path drawn twice. */
export function Limb({ d, w, c, o = 5 }: { d: string; w: number; c: string; o?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={C.line} strokeWidth={w + o} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
