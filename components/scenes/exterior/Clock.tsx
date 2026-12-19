"use client";

import { useEffect, useState } from "react";
import { C, range } from "./draw";

/** The tower clock keeps the visitor's own time. Ten past ten until the page wakes up. */
export default function Clock() {
  const [t, setT] = useState({ h: 10, m: 10 });
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setT({ h: d.getHours(), m: d.getMinutes() });
    };
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 5000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  return (
    <g id="clock" transform="translate(800 196)">
      <circle r="43" fill={C.brickShade} stroke={C.line} strokeWidth="2.5" />
      <circle r="36" fill="#fff6dc" stroke={C.line} strokeWidth="2.5" />
      {range(12).map((i) => (
        <path key={i} d={i % 3 ? "M0-31v5" : "M0-32v9"} stroke={C.line} strokeWidth={i % 3 ? 2 : 4} transform={`rotate(${i * 30})`} />
      ))}
      <path d="M0 5V-17" stroke={C.line} strokeWidth="5" strokeLinecap="round" transform={`rotate(${(t.h % 12) * 30 + t.m / 2})`} />
      <path d="M0 7V-26" stroke={C.line} strokeWidth="3" strokeLinecap="round" transform={`rotate(${t.m * 6})`} />
      <circle r="3.5" fill={C.brick} />
    </g>
  );
}
