"use client";

import { useEffect, useRef, useState } from "react";

import { useReducedMotion } from "@/lib/use-reduced-motion";

/** How long the page leaves a visitor's own choice alone before it carries on by itself. */
const HOLD_MS = 9000;

/**
 * An index that moves on by itself while `running`, and that a visitor can set.
 * A visitor's choice stays for `HOLD_MS`, or for good when `keep` is set.
 * With reduced motion it only moves when asked.
 */
export function useAutoplay({ count, every, running, keep = false, start = 0 }: { count: number; every: number; running: boolean; keep?: boolean; start?: number }): readonly [number, (index: number) => void] {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(start);
  const [kept, setKept] = useState(false);
  const heldUntil = useRef(0);

  useEffect(() => {
    if (!running || reduced || kept) return;
    const wait = Math.max(every, heldUntil.current - Date.now());
    const timer = window.setTimeout(() => setIndex((index + 1) % count), wait);
    return () => window.clearTimeout(timer);
  }, [count, every, index, kept, reduced, running]);

  function choose(next: number): void {
    heldUntil.current = Date.now() + HOLD_MS;
    if (keep) setKept(true);
    setIndex(next);
  }

  return [index, choose];
}
