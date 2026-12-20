"use client";

import { useEffect, useMemo, useRef } from "react";
import { PLATFORMS } from "@/data/station";
import { ACTOR, createGait } from "../platforms/gait";
import { cameraY, COACH, coachAt, EARLY, EXIT, LANE, OUT, timetable, trainAt, whereIs } from "../platforms/route";

/*
  One scroll value drives everything. It is measured in screen heights:
    0.0 - 2.2  walk from the road, up the steps and through the main arch
    2.2 - 3.4  LED board, first job
    3.4 - 4.5  LED board, second job
    4.5 - 5.5  LED board, platforms
    5.5 - 6.4  out of the hall through the middle arch
    6.4 - end  the three platforms, timed in platforms/route.ts

  The walk is a real camera dolly. A plane that meets the ground at world y sits at
  distance 256 / (y - 640), and after travelling t it is drawn at distance / (distance - t).
*/
const WALK = 2.2;
const PAGES = [3.4, 4.5];
const STEPS = 15;
const EYE = 640;
const distanceOf = (y: number) => 256 / (y - EYE);
const FACADE = distanceOf(722);
/** Stop once the arch is twelve times its starting size and has left the frame. */
const TRAVEL = FACADE * (1 - 1 / 12);
const HALL = 4.77;
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

/** How far the camera is through the middle arch when the glare takes over. */
const THROUGH = 0.8;
/** The platforms are switched on a little early, while the glare still covers everything. */
const CUT = OUT - 0.15;

interface JourneyProps {
  /** Number of coaches on each platform's train. */
  coaches: number[];
  children: React.ReactNode;
}

export default function Journey({ coaches, children }: JourneyProps) {
  const root = useRef<HTMLDivElement>(null);
  const goTo = useRef((platform: number) => document.getElementById(`platform-${platform}`)?.scrollIntoView());
  const { halts, end } = useMemo(() => timetable(coaches), [coaches]);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop = () => {};
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const stage = el.firstElementChild as HTMLElement;
      const q = (s: string) => el.querySelector(s) as HTMLElement;
      const planes = [...el.querySelectorAll<HTMLElement>("[data-plane]")].map((node) => ({
        node,
        d: distanceOf(Number(node.dataset.plane)),
      }));
      const hall = q(".hall");
      const inner = q(".hall-inner");
      const world = q(".world");
      const him = q("#protagonist");
      const side = el.querySelector(".zaib-side") as SVGSVGElement;
      const gait = createGait(side);
      const strips = [...el.querySelectorAll<HTMLElement>(".strip")];
      const trains = [...el.querySelectorAll<HTMLElement>(".platform-train")];
      const far = q(".far");
      const night = q(".line-night");
      const glare = q(".glare");
      const lives = [...el.querySelectorAll<HTMLElement>("[data-life]")].map((node) => ({ node, x: Number(node.dataset.life) }));
      const signals = halts.map((_, i) => q(`[data-halt="${i}"]`));
      const indicators = [...el.querySelectorAll("[data-indicator]")];
      const sun = q(".sun");
      const top = q(".frame-top");
      const dusk = q(".dusk");
      const hint = q(".enter-hint");
      const light = q(".hall-light");

      const rolls = [...el.querySelectorAll<HTMLElement>(".led-roll")].map((view) => ({
        view,
        list: view.firstElementChild as HTMLElement,
        extra: 0,
      }));

      /** Scroll distance on the platforms against everywhere else, set in journey.css. */
      let pace = 1;
      let box = { x: 0, y: 0, u: 1, w: 0, h: 0 };
      const measure = () => {
        pace = Number(getComputedStyle(el).getPropertyValue("--pace")) || 1;
        box = {
          x: world.offsetLeft + world.offsetWidth / 2,
          y: world.offsetTop + (world.offsetHeight * EYE) / 900,
          u: world.offsetWidth / 1600,
          w: hall.offsetWidth,
          h: hall.offsetHeight,
        };
        for (const r of rolls) r.extra = Math.max(0, r.view.scrollHeight - r.view.clientHeight);
      };

      /* Out of the hall, then along the platforms. */
      let x = 0;
      let camY = 0;
      let blink = 0;
      const drawPlatforms = (v: number) => {
        const out = clamp((v - EXIT) / (OUT - EXIT));
        const on = v >= CUT;
        const near = whereIs(halts, v);
        for (const life of lives) life.node.classList.toggle("asleep", !on || Math.abs(life.x - near) > 2500);
        if (out && !on) inner.style.transform = `scale(${(1 / (1 - out * THROUGH)).toFixed(4)})`;
        if (on) hall.style.visibility = "hidden";
        el.classList.toggle("on-line", on);
        glare.style.opacity = String(Math.max(blink, on ? 1 - clamp((v - OUT) / 0.3) : clamp((out - 0.45) / 0.35)));
        him.style.transform = on ? `scale(${ACTOR})` : "";
        if (!on) return;

        x = near;
        camY = cameraY(x);
        const u = box.u;
        const pan = `translate3d(${((800 - x) * u).toFixed(1)}px, ${((LANE - camY) * u).toFixed(1)}px, 0)`;
        for (const s of strips) s.style.transform = pan;
        far.style.transform = `translate3d(${(-x * 0.04 * u).toFixed(1)}px, ${((LANE - camY) * 0.3 * u).toFixed(1)}px, 0)`;
        night.style.opacity = (clamp(x / halts[2].x) * 0.9).toFixed(3);
        const reach = box.w / 2 / u;
        halts.forEach((h, i) => {
          // Faded rather than hidden, so the links on board can still be reached with Tab
          trains[i].classList.toggle("away", v < h.stand - EARLY || (h.gone > h.leave && v >= h.gone));
          const run = trainAt(h, v, reach);
          trains[i].style.transform = `translate3d(${(run * u).toFixed(1)}px, 0, 0)`;
          const here = v >= h.stand - EARLY && v <= h.gone;
          if (!here) return;
          // A wheel is 52 units across, so each degree is 0.454 of a unit travelled
          trains[i].style.setProperty("--roll", String(Math.round(run / 0.454) % 360));
          const leaving = h.gone > h.leave && v > h.leave - 0.15;
          signals[i].classList.toggle("cleared", leaving);
          const coach = clamp(Math.round(run / COACH), 0, h.coaches - 1) + 1;
          const board = v < h.first - 0.1 ? "ARRIVING" : leaving ? "DEPARTING" : `COACH ${coach}/${h.coaches}`;
          if (indicators[i].textContent !== board) indicators[i].textContent = board;
        });
      };

      let shown = -1;
      const draw = (v: number) => {
        const p = clamp(v / WALK);
        const t = TRAVEL * p;
        const inside = p >= 1;

        for (const { node, d } of planes) {
          const left = d - t;
          const gone = inside || left < d * 0.08;
          node.style.visibility = gone ? "hidden" : "";
          if (!gone) node.style.transform = p ? `scale(${(d / left).toFixed(4)})` : "";
        }
        hall.style.visibility = p > 0 ? "visible" : "hidden";
        hall.style.opacity = String(clamp(p * 9));
        const scale = FACADE / (FACADE - t);
        if (inside || !p) {
          hall.style.clipPath = "none";
          inner.style.transform = "";
        } else {
          // The building in front has a real opening. A plain box around it keeps the hall out of the sky.
          const k = box.u * scale;
          const edge = (n: number) => `${n.toFixed(1)}px`;
          hall.style.clipPath = `inset(${edge(box.y - 72 * k)} ${edge(box.w - box.x - 92 * k)} ${edge(box.h - box.y - 84 * k)} ${edge(box.x - 92 * k)})`;
          inner.style.transform = `scale(${((HALL - TRAVEL) / (HALL - t)).toFixed(4)})`;
        }
        el.classList.toggle("outside", !p);
        el.classList.toggle("inside", inside);
        sun.style.visibility = inside ? "hidden" : "";
        top.style.opacity = String(1 - clamp(p * 3));
        top.style.transform = `translateY(${(-p * 60).toFixed(1)}%)`;
        dusk.style.opacity = String(1 - clamp((p - 0.55) / 0.4));
        light.style.opacity = String(clamp((p - 0.8) / 0.2));
        hint.style.opacity = String(1 - clamp(v * 6));

        const page = v < WALK * 0.8 ? -1 : v < PAGES[0] ? 0 : v < PAGES[1] ? 1 : 2;
        if (page !== shown) el.dataset.page = String((shown = page));
        el.classList.toggle("looking-up", p > 0.94 && v < EXIT);
        drawPlatforms(v);
        rolls.forEach(({ list, extra }, i) => {
          const from = i ? PAGES[i - 1] : WALK;
          const along = clamp(((v - from) / (PAGES[i] - from) - 0.2) / 0.6);
          list.style.transform = extra ? `translateY(${(-extra * along).toFixed(1)}px)` : "";
        });
      };

      /* Feet follow the scroll: stop scrolling and he puts the foot down and stands. */
      let v = 0;
      let last = 0;
      let effort = 0;
      let dir: 1 | -1 = 1;
      let turn = 0;
      const platformFeet = () => {
        const halt = halts.some((h) => v >= h.stand && v <= h.gone);
        const moving = !halt && Math.abs(v - last) > 0.0004;
        if (Math.abs(v - last) > 0.002) dir = v > last ? 1 : -1;
        last = v;
        effort += ((moving ? 1 : 0) - effort) * 0.16;
        // Standing on a platform he turns his back to us and watches the train
        turn += ((halt ? 1 : 0) - turn) * 0.2;
        if (Math.abs(turn - (halt ? 1 : 0)) < 0.01) turn = halt ? 1 : 0;
        const facing = turn < 0.5;
        side.style.visibility = facing ? "visible" : "hidden";
        him.style.visibility = facing ? "hidden" : "";
        him.style.transform = `scale(${(ACTOR * Math.max(0.15, turn * 2 - 1)).toFixed(3)}, ${ACTOR})`;
        side.style.transform = `scale(${(dir * ACTOR * Math.max(0.15, 1 - turn * 2)).toFixed(3)}, ${ACTOR})`;
        if (facing) gait(x, camY, effort, dir);
        for (const part of ["--l", "--r", "--sway"]) him.style.setProperty(part, "0");
        el.classList.remove("walking");
      };
      const feet = () => {
        if (v >= CUT) return platformFeet();
        if (side.style.visibility === "visible" || turn) {
          side.style.visibility = him.style.visibility = "";
          turn = 0;
        }
        const walking = (v > 0.01 && v < WALK) || v > EXIT;
        const moving = walking && Math.abs(v - last) > 0.0004;
        last = v;
        effort += ((moving ? 1 : 0) - effort) * 0.16;
        if (effort < 0.004) {
          if (!effort) return;
          effort = 0;
        }
        const phase = Math.sin((v / WALK) * STEPS * Math.PI);
        him.style.setProperty("--l", (Math.max(0, phase) * effort).toFixed(3));
        him.style.setProperty("--r", (Math.max(0, -phase) * effort).toFixed(3));
        him.style.setProperty("--sway", (phase * effort).toFixed(3));
        el.classList.toggle("walking", effort > 0.05);
      };

      const lenis = new Lenis({ lerp: 0.11 });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.add(feet);

      const follow = (self: ScrollTrigger) => {
        const at = self.progress * (OUT + (end - OUT) * pace);
        v = at < OUT ? at : OUT + (at - OUT) / pace;
        draw(v);
      };
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        // Measured on the page itself, so a sliding address bar does not move him
        end: () => `+=${el.offsetHeight - stage.offsetHeight}`,
        onRefresh: (self) => {
          measure();
          follow(self);
        },
        onUpdate: follow,
      });
      measure();
      follow(trigger);

      const scrollFor = (at: number) => {
        const far = at < OUT ? at : OUT + (at - OUT) * pace;
        return trigger.start + (far / (OUT + (end - OUT) * pace)) * (trigger.end - trigger.start);
      };

      /* Choosing a platform: the glare covers the jump, then the train pulls in by itself. */
      goTo.current = (platform) => {
        const h = halts[platform - 1];
        gsap.killTweensOf(cover);
        gsap.to(cover, {
          on: 1,
          duration: 0.25,
          onUpdate: showCover,
          onComplete: () => {
            lenis.scrollTo(scrollFor(h.stand - 0.15), { immediate: true, force: true });
            lenis.scrollTo(scrollFor(coachAt(h, 0)), { duration: 3 });
            gsap.to(cover, { on: 0, duration: 0.5, onUpdate: showCover });
          },
        });
      };
      const cover = { on: 0 };
      const showCover = () => {
        blink = cover.on;
        draw(v);
      };
      const onClick = (e: MouseEvent) => {
        const link = e.target instanceof Element && e.target.closest<HTMLElement>("[data-platform]");
        if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        goTo.current(Number(link.dataset.platform));
      };
      el.addEventListener("click", onClick);
      const asked = /^#platform-([123])$/.exec(window.location.hash);
      if (asked) goTo.current(Number(asked[1]));

      /* Tabbing to a platform link brings the board to that page, and tabbing to a coach brings the train to it. */
      const onFocus = (e: FocusEvent) => {
        if (!(e.target instanceof Element) || !e.target.matches(":focus-visible")) return;
        if (e.target.closest("[data-platform]") && (shown !== 2 || v > EXIT)) lenis.scrollTo(scrollFor(PAGES[1] + 0.5), { immediate: true });
        const coach = e.target.closest<HTMLElement>("[data-coach]")?.dataset.coach?.split("-").map(Number);
        if (coach) lenis.scrollTo(scrollFor(coachAt(halts[coach[0]], coach[1])), { immediate: true });
      };
      el.addEventListener("focusin", onFocus);

      stop = () => {
        el.removeEventListener("focusin", onFocus);
        el.removeEventListener("click", onClick);
        gsap.killTweensOf(cover);
        trigger.kill();
        gsap.ticker.remove(raf);
        gsap.ticker.remove(feet);
        lenis.destroy();
      };
    })();

    return () => {
      cancelled = true;
      stop();
    };
  }, [halts, end]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const platform = PLATFORMS.find((p) => String(p.no) === e.key);
      if (platform) goTo.current(platform.no);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div ref={root} className="journey" data-page="-1" style={{ "--walk": OUT, "--ride": (end - OUT).toFixed(2) } as React.CSSProperties}>
      <div className="stage">{children}</div>
    </div>
  );
}
