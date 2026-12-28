"use client";

import { useEffect, useState, type RefObject } from "react";

/** Whether an element is in the middle part of the screen, for motion that should only run while someone can see it. */
export function useVisible(ref: RefObject<Element | null>, margin = "-15% 0px -15% 0px"): boolean {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (element === null) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { rootMargin: margin });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, margin]);

  return visible;
}
