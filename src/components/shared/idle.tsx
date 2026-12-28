"use client";

import { useEffect } from "react";

/** Marks sections that are off screen, so their looping decoration pauses (see `[data-idle]` in globals.css). */
export function PauseOffscreen() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.toggleAttribute("data-idle", !entry.isIntersecting);
      },
      { rootMargin: "120px 0px" },
    );
    for (const section of document.querySelectorAll("main > section, footer")) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return null;
}
