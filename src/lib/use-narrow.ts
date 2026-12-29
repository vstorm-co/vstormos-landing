"use client";

import { useSyncExternalStore } from "react";

/** Below this width the scenes lay themselves out for a phone. `globals.css` uses the same limit for their crops. */
const NARROW = "(max-width: 719px)";

export function isNarrow(): boolean {
  return window.matchMedia(NARROW).matches;
}

function watch(onChange: () => void): () => void {
  const query = window.matchMedia(NARROW);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function useNarrow(): boolean {
  return useSyncExternalStore(watch, isNarrow, () => false);
}

/** A phone has no pointer to click with. */
export function forTouch(text: string): string {
  return text.replaceAll("Click", "Tap").replaceAll("click", "tap");
}
