"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL } from "@/data/contact";

export default function CopyEmail({ className = "plate plate-paper" }: { className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let next: "copied" | "failed" = "copied";
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      next = "failed";
    }
    setState(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2400);
  };

  const label = { idle: "Copy email address", copied: "Copied. Postage paid.", failed: EMAIL }[state];
  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">{label}</span>
    </button>
  );
}
