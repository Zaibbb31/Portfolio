/*
  The route after the hall, in world units (1600 x 900, the same as every other scene).
  It is one long side-on strip: down a few steps to Platform 1, then up, over and down a
  footbridge to Platform 2, and again to Platform 3. The camera keeps him centred.
*/
export const LANE = 884;
export const RISE = 30;
export const TREAD = 43;
export const HALL_STEPS = 8;
export const BRIDGE_STEPS = 23;
export const DECK = LANE - BRIDGE_STEPS * RISE;
export const LANDING = LANE - HALL_STEPS * RISE;
const RUN = BRIDGE_STEPS * TREAD;
const SPAN = 500;
const APRON = 620;

/** x is the foot of the flight. dir 1 climbs to the right, -1 climbs to the left. */
export interface Flight { x: number; steps: number; dir: 1 | -1 }

const HALL_FOOT = 120 + HALL_STEPS * TREAD;
export const STOPS = [0, 1, 2].map((i) => HALL_FOOT + APRON + i * (APRON * 2 + RUN * 2 + SPAN));
export const HALL_FLIGHT: Flight = { x: HALL_FOOT, steps: HALL_STEPS, dir: -1 };
/** One footbridge between each pair of platforms. */
export const BRIDGES = STOPS.slice(1).map((next, i) => ({
  up: { x: STOPS[i] + APRON, steps: BRIDGE_STEPS, dir: 1 } as Flight,
  down: { x: next - APRON, steps: BRIDGE_STEPS, dir: -1 } as Flight,
  from: STOPS[i] + APRON + RUN,
  to: next - APRON - RUN,
}));
const FLIGHTS = [HALL_FLIGHT, ...BRIDGES.flatMap((b) => [b.up, b.down])];

/** Height of whatever is underfoot at x, one flat tread at a time. */
export function treadY(x: number) {
  if (x <= HALL_FOOT - HALL_STEPS * TREAD) return LANDING;
  for (const f of FLIGHTS) {
    const along = (x - f.x) * f.dir;
    if (along >= 0 && along < f.steps * TREAD) return LANE - (Math.floor(along / TREAD) + 1) * RISE;
  }
  return BRIDGES.some((b) => x >= b.from && x <= b.to) ? DECK : LANE;
}

/** Every footfall of the whole walk. Even ones are one foot, odd ones the other. */
export const FOOTFALLS: { x: number; y: number }[] = [];
{
  const step = (x: number) => FOOTFALLS.push({ x, y: treadY(x) });
  const flat = (a: number, b: number) => {
    const n = Math.round((b - a) / 60);
    for (let i = 0; i < n; i++) step(a + ((i + 0.5) * (b - a)) / n);
  };
  const climb = ({ x, steps, dir }: Flight) => {
    const left = dir === 1 ? x : x - steps * TREAD;
    for (let i = 0; i < steps; i++) step(left + (i + 0.5) * TREAD);
  };
  flat(-240, HALL_FOOT - HALL_STEPS * TREAD);
  climb(HALL_FLIGHT);
  let from = HALL_FOOT;
  for (const b of BRIDGES) {
    flat(from, b.up.x);
    climb(b.up);
    flat(b.from, b.to);
    climb(b.down);
    from = b.down.x;
  }
  flat(from, STOPS[2] + 240);
}

/** Index of the footfall at or just behind x. */
export function footfallAt(x: number) {
  let lo = 0;
  let hi = FOOTFALLS.length - 2;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (FOOTFALLS[mid].x <= x) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

/** The smooth line his weight follows over the treads. */
export function bodyY(x: number) {
  const a = FOOTFALLS[footfallAt(x)];
  const b = FOOTFALLS[footfallAt(x) + 1];
  return a.y + ((b.y - a.y) * (x - a.x)) / (b.x - a.x);
}
/** The same line with its corners rounded off, for the camera. */
export function cameraY(x: number) {
  let sum = 0;
  for (let i = -4; i <= 4; i++) sum += bodyY(Math.min(Math.max(x + i * 28, 0), STOPS[2]));
  return sum / 9;
}

/* ---------- When things happen, in screen heights of scroll ---------- */
/** He leaves the LED board, and is out of the hall. */
export const EXIT = 5.5;
export const OUT = 6.4;
const PACE = 1500;
const ARRIVE = 1;
/** The train starts in while he is still walking the last few steps. */
export const EARLY = 0.2;
const SLOT = 0.75;
const DEPART = 0.7;

export const COACH = 916;
const LOCO = 1200;
const HALF = COACH / 2;

export interface Halt {
  x: number;
  coaches: number;
  /** Scroll positions: he starts walking here, stands, first coach, last coach has been seen, train gone. */
  set: number;
  stand: number;
  first: number;
  leave: number;
  gone: number;
}

export function timetable(coaches: number[]) {
  let at = OUT;
  let x = 0;
  const halts = STOPS.map((stop, i): Halt => {
    const set = at;
    const stand = set + (stop - x) / PACE;
    const first = stand + ARRIVE;
    const leave = first + (coaches[i] - 1) * SLOT + 0.5;
    const gone = leave + (i < 2 ? DEPART : 0);
    x = stop;
    at = gone;
    return { x: stop, coaches: coaches[i], set, stand, first, leave, gone };
  });
  return { halts, end: at };
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => n * n * (3 - 2 * n);

export function whereIs(halts: Halt[], v: number) {
  let x = 0;
  for (const h of halts) {
    if (v <= h.set) break;
    x += (h.x - x) * clamp((v - h.set) / (h.stand - h.set));
  }
  return x;
}

/** How far the train has run past the point where its first coach is centred. reach is half the screen width. */
export function trainAt(h: Halt, v: number, reach: number) {
  if (v < h.first) {
    const start = h.stand - EARLY;
    return -(reach + HALF + LOCO + EARLY * PACE) * (1 - clamp((v - start) / (h.first - start))) ** 2.4;
  }
  const last = (h.coaches - 1) * COACH;
  if (v < h.leave) {
    const n = (v - h.first) / SLOT;
    const i = Math.floor(n);
    return Math.min(last, (i + smooth(clamp((n - i - 0.45) / 0.55))) * COACH);
  }
  return last + (h.gone > h.leave ? clamp((v - h.leave) / (h.gone - h.leave)) ** 2 * (reach + HALF + 30) : 0);
}

/** Scroll position at which coach i stands centred. */
export const coachAt = (h: Halt, i: number) => h.first + i * SLOT + 0.16;
