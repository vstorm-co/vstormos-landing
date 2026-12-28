"use client";

import { useEffect } from "react";

const GAP_S = 0.08;
const EYE_REACH_PX = 2.6;

/** The blocks that rise one after another: a heading's lines, the cards of a grid, or the block itself. */
function parts(block: Element): readonly Element[] {
  if (block.matches(".folders")) return [];
  if (block.matches(".bento, .faq, .rise-group, .title-group")) return [...block.children];
  return [block];
}

/** Blocks below the first screen rise as they come into view. Without script they are simply there. */
function riseOnScroll(): () => void {
  const observer = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        element.style.setProperty("--rise-delay", `${Math.min(order, 5) * GAP_S}s`);
        element.dataset.rise = "in";
        order += 1;
      }
    },
    { rootMargin: "0px 0px -7% 0px" },
  );

  const finish = (event: AnimationEvent) => {
    const element = event.target as HTMLElement;
    if (event.animationName === "rise") delete element.dataset.rise;
  };

  const waiting: HTMLElement[] = [];
  for (const child of document.querySelectorAll("main > section > *")) {
    for (const block of child.matches(".wrap") ? child.children : [child]) {
      for (const part of parts(block)) {
        if (!(part instanceof HTMLElement) || part.getBoundingClientRect().top < window.innerHeight) continue;
        waiting.push(part);
      }
    }
  }
  for (const element of waiting) {
    element.dataset.rise = "wait";
    observer.observe(element);
  }
  document.addEventListener("animationend", finish);

  return () => {
    observer.disconnect();
    document.removeEventListener("animationend", finish);
    for (const element of waiting) delete element.dataset.rise;
  };
}

/** Every agent on screen looks at the pointer, or at the last place somebody touched. */
function lookAtPointer(): () => void {
  let frame = 0;
  let x = 0;
  let y = 0;

  const look = () => {
    frame = 0;
    const eyes = [...document.querySelectorAll<SVGGElement>("section:not([data-idle]) .eye")];
    const boxes = eyes.map((eye) => eye.ownerSVGElement?.getBoundingClientRect());
    eyes.forEach((eye, index) => {
      const box = boxes[index];
      if (box === undefined || box.bottom < 0 || box.top > window.innerHeight) return;
      const dx = x - (box.left + box.width / 2);
      const dy = y - (box.top + box.height / 2);
      const reach = EYE_REACH_PX / Math.max(Math.hypot(dx, dy), 60);
      eye.style.translate = `${(dx * reach).toFixed(2)}px ${(dy * reach).toFixed(2)}px`;
    });
  };
  const follow = (event: PointerEvent) => {
    x = event.clientX;
    y = event.clientY;
    if (frame === 0) frame = requestAnimationFrame(look);
  };

  window.addEventListener("pointermove", follow, { passive: true });
  window.addEventListener("pointerdown", follow, { passive: true });
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", follow);
    window.removeEventListener("pointerdown", follow);
  };
}

export function PageMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stops = [riseOnScroll(), lookAtPointer()];
    return () => {
      for (const stop of stops) stop();
    };
  }, []);

  return null;
}
