"use client";

import { useEffect } from "react";

/** Leave entrance timings intact by resuming decorations slightly before they scroll into view. */
export function VisibleMotion() {
  useEffect(() => {
    const sections = document.querySelectorAll("main > section, footer");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          target.toggleAttribute("data-offscreen", !isIntersecting);
        }
      },
      { rootMargin: "240px 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      sections.forEach((section) => section.removeAttribute("data-offscreen"));
    };
  }, []);

  return null;
}
