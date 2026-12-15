"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribePointer(callback: () => void) {
  const mq = window.matchMedia(FINE_POINTER_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

const getPointerSnapshot = () => window.matchMedia(FINE_POINTER_QUERY).matches;
const getServerPointerSnapshot = () => false;

function isInteractiveTarget(target: HTMLElement) {
  return (
    target.closest("a, button, [role='button']") !== null ||
    window.getComputedStyle(target).cursor === "pointer"
  );
}

export default function CustomCursor() {
  const isDesktop = useSyncExternalStore(
    subscribePointer,
    getPointerSnapshot,
    getServerPointerSnapshot
  );
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isDesktop) return;

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let frame: number | null = null;
    let lastHovered: EventTarget | null = null;

    const render = () => {
      current.x += (target.x - current.x) * 0.55;
      current.y += (target.y - current.y) * 0.55;

      const settled =
        Math.abs(target.x - current.x) < 0.1 && Math.abs(target.y - current.y) < 0.1;
      if (settled) {
        current.x = target.x;
        current.y = target.y;
      }

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      }

      frame = settled ? null : requestAnimationFrame(render);
    };

    const handleMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (frame === null) frame = requestAnimationFrame(render);

      setIsVisible(true);
      document.documentElement.classList.add("custom-cursor-active");

      if (e.target !== lastHovered && e.target instanceof HTMLElement) {
        lastHovered = e.target;
        setIsPointer(isInteractiveTarget(e.target));
      }
    };

    const handleTouchStart = () => {
      setIsVisible(false);
      document.documentElement.classList.remove("custom-cursor-active");
    };
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (frame !== null) cancelAnimationFrame(frame);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[999999] transition-opacity duration-150"
      style={{
        transform: "translate3d(-100px, -100px, 0)",
        opacity: isVisible ? 1 : 0,
        willChange: "transform",
      }}
    >
      <div
        className={`transition-transform duration-100 ease-out origin-top-left ${
          isClicking ? "scale-90" : isPointer ? "scale-115 -rotate-6" : "scale-100"
        }`}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
        >
          <path
            d="M4 3L18.5 12.5L11.5 14L8 20.5L4 3Z"
            fill="#ffffff"
            stroke="#111111"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
