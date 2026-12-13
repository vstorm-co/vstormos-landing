"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/site";
import type { Agent } from "./agent-stage";

// Six columns of Blender views, starting 18° left of the resting mark, in 2° steps.
const SIZE = 560;
const REST = 9;
const LAST = 29;
const COLUMNS = 6;

/** Keep the high-resolution still until a pointer actually approaches the agent. */
export function useAgentTurn(name: Agent["character"], reduced: boolean) {
  const bench = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const area = bench.current;
    const canvas = surface.current;
    if (!area || !canvas || reduced) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let sheet: HTMLImageElement | undefined;
    let position = REST;
    let target = REST;
    let last = REST;
    let frame = 0;
    let previous = 0;

    function draw(now: number) {
      frame = 0;
      if (!sheet?.naturalWidth || !context || !canvas) return;
      const elapsed = previous ? Math.min(42, now - previous) : 16;
      previous = now;
      position += (target - position) * (1 - Math.exp(-elapsed / 86));
      if (Math.abs(target - position) < 0.15) position = target;
      const current = Math.round(position);
      if (current !== last) {
        const x = (current % COLUMNS) * SIZE;
        const y = Math.floor(current / COLUMNS) * SIZE;
        context.clearRect(0, 0, SIZE, SIZE);
        context.drawImage(sheet, x, y, SIZE, SIZE, 0, 0, SIZE, SIZE);
        canvas.hidden = current === REST;
        last = current;
      }
      if (position !== target) frame = requestAnimationFrame(draw);
    }

    function start() {
      if (!frame && position !== target) {
        previous = 0;
        frame = requestAnimationFrame(draw);
      }
    }

    function follow(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !area) return;
      const rect = area.getBoundingClientRect();
      // The centre of the pedestal is at 44% of the render.
      target = Math.round(
        Math.max(0, Math.min(1, ((event.clientX - rect.left) / rect.width) * 1.3 - 0.1)) * LAST,
      );
      if (!sheet) {
        sheet = new Image();
        sheet.onload = start;
        sheet.src = asset("/crew/turn/" + name + ".webp");
      } else if (sheet.complete) start();
    }

    function rest() {
      target = REST;
      start();
    }

    area.addEventListener("pointermove", follow);
    area.addEventListener("pointerleave", rest);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", follow);
      area.removeEventListener("pointerleave", rest);
      if (sheet) sheet.onload = null;
      canvas.hidden = true;
    };
  }, [name, reduced]);

  return { bench, surface, size: SIZE };
}
