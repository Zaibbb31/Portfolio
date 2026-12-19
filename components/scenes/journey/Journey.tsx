"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { PLATFORMS } from "@/data/station";

/*
  One scroll value drives everything. It is measured in screen heights:
    0.0 - 2.2  walk from the road, up the steps and through the main arch
    2.2 - 3.4  LED board, first job
    3.4 - 4.5  LED board, second job
    4.5 - 5.6  LED board, platforms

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

export default function Journey({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();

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

      const q = (s: string) => el.querySelector(s) as HTMLElement;
      const planes = [...el.querySelectorAll<HTMLElement>("[data-plane]")].map((node) => ({
        node,
        d: distanceOf(Number(node.dataset.plane)),
      }));
      const hall = q(".hall");
      const inner = q(".hall-inner");
      const world = q(".world");
      const him = q(".protagonist");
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

      let box = { x: 0, y: 0, u: 1, w: 0, h: 0 };
      const measure = () => {
        box = {
          x: world.offsetLeft + world.offsetWidth / 2,
          y: world.offsetTop + (world.offsetHeight * EYE) / 900,
          u: world.offsetWidth / 1600,
          w: hall.offsetWidth,
          h: hall.offsetHeight,
        };
        for (const r of rolls) r.extra = Math.max(0, r.view.scrollHeight - r.view.clientHeight);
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
        el.classList.toggle("looking-up", p > 0.94);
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
      const feet = () => {
        const moving = v > 0.01 && v < WALK && Math.abs(v - last) > 0.0004;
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
        v = (self.progress * (self.end - self.start)) / window.innerHeight;
        draw(v);
      };
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        onRefresh: (self) => {
          measure();
          follow(self);
        },
        onUpdate: follow,
      });
      measure();
      follow(trigger);

      /* Tabbing to a platform link brings the board to that page. */
      const onFocus = (e: FocusEvent) => {
        const isPlatform = e.target instanceof Element && e.target.closest("[data-platform]");
        if (isPlatform && shown !== 2) lenis.scrollTo((PAGES[1] + 0.5) * window.innerHeight, { immediate: true });
      };
      el.addEventListener("focusin", onFocus);

      stop = () => {
        el.removeEventListener("focusin", onFocus);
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
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const platform = PLATFORMS.find((p) => String(p.no) === e.key);
      if (platform) router.push(platform.href);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <div ref={root} className="journey" data-page="-1">
      <div className="stage">{children}</div>
    </div>
  );
}
