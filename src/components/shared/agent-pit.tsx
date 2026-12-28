"use client";

import { useEffect, useRef } from "react";

import { Blob, Character, type AgentIndex } from "@/components/shared/character";
import { createPit, drag, hop, release, step, type Ball } from "@/lib/ball-pit";

interface Dropped {
  agent: AgentIndex;
  /** Width on a desktop; a phone draws everything at half of it. */
  size: number;
  dressed: boolean;
}

const small = (agent: AgentIndex, size: number): Dropped => ({ agent, size, dressed: false });
const dressed = (agent: AgentIndex): Dropped => ({ agent, size: 116, dressed: true });

const DROPPED: readonly Dropped[] = [
  small(1, 54), small(3, 82), dressed(0), small(2, 62), small(0, 48), small(4, 76), small(1, 58),
  dressed(1), small(3, 50), small(2, 80), small(0, 66), small(4, 46), dressed(2), small(1, 78),
  small(3, 60), small(0, 82), small(2, 52), dressed(3), small(4, 64), small(1, 48), small(3, 74),
  small(2, 56), dressed(4), small(0, 58), small(4, 80), small(1, 68), small(3, 46), small(2, 70), small(0, 74),
];

/** The character is drawn wider than its body, so its collision circle is smaller than its box. */
const radiusOf = (element: HTMLElement) => (element.offsetWidth * (element.dataset.dressed === "true" ? 0.86 : 1)) / 2;

/** Agents that fall in front of the wordmark when it is scrolled into view, and that can be thrown around. */
export function AgentPit() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const area = box.current;
    if (area === null) return;
    const elements = [...area.querySelectorAll<HTMLElement>("[data-ball]")].filter((element) => element.offsetWidth > 0);
    const pit = createPit(area.clientWidth, area.clientHeight, elements.map(radiusOf));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let stillFrames = 0;
    let started = false;
    let pointer = { x: 0, y: 0, dx: 0, dy: 0, travelled: 0 };

    const draw = () => {
      pit.balls.forEach((ball, index) => {
        const element = elements[index];
        if (element === undefined) return;
        const half = element.offsetWidth / 2;
        element.style.transform = `translate(${(ball.x - half).toFixed(1)}px, ${(ball.y - half).toFixed(1)}px) rotate(${ball.tilt.toFixed(3)}rad)`;
      });
    };
    const settle = (frames: number) => {
      for (let i = 0; i < frames; i++) step(pit);
      draw();
    };
    const tick = () => {
      const moved = step(pit);
      draw();
      stillFrames = moved < 0.3 && pit.held === null ? stillFrames + 1 : 0;
      frame = stillFrames > 40 ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      stillFrames = 0;
      if (frame === 0 && started && !calm) frame = requestAnimationFrame(tick);
    };

    draw();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (started || !entry?.isIntersecting) return;
        started = true;
        observer.disconnect();
        if (calm) settle(900);
        else wake();
      },
      { rootMargin: "0px 0px -180px 0px" },
    );
    observer.observe(area);

    const locate = (event: PointerEvent) => {
      const bounds = area.getBoundingClientRect();
      return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    };
    const ballAt = (target: EventTarget | null): Ball | null => {
      const element = target instanceof Element ? target.closest<HTMLElement>("[data-ball]") : null;
      return element === null ? null : (pit.balls[elements.indexOf(element)] ?? null);
    };
    const onDown = (event: PointerEvent) => {
      if (!started) return;
      pit.held = ballAt(event.target);
      pointer = { ...locate(event), dx: 0, dy: 0, travelled: 0 };
      wake();
    };
    const onMove = (event: PointerEvent) => {
      if (pit.held === null) return;
      const { x, y } = locate(event);
      const dx = x - pointer.x;
      const dy = y - pointer.y;
      pointer = { x, y, dx, dy, travelled: pointer.travelled + Math.hypot(dx, dy) };
      drag(pit, pit.held, x, y);
      wake();
    };
    const onUp = () => {
      const ball = pit.held;
      if (ball === null) return;
      pit.held = null;
      if (pointer.travelled < 6) hop(pit, ball);
      else release(ball, pointer.dx, pointer.dy);
      wake();
    };
    const onResize = () => {
      pit.width = area.clientWidth;
      pit.height = area.clientHeight;
      if (calm) settle(200);
      else wake();
    };

    area.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    window.addEventListener("resize", onResize);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      area.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={box} aria-hidden className="relative mt-3 h-[330px] select-none desk:mt-0 desk:h-[560px]">
      <div className="figure absolute inset-x-0 bottom-[30px] whitespace-nowrap text-center text-[20.6vw] !leading-[0.95] !tracking-[-0.065em]">AgenticOS</div>
      {DROPPED.map((item, index) => (
        <span
          key={index}
          data-ball=""
          data-dressed={item.dressed}
          className="absolute left-0 top-0 w-[calc(var(--size)*0.52)] cursor-grab touch-pan-y will-change-transform active:cursor-grabbing max-tab:nth-[4n]:hidden desk:w-(--size)"
          style={{ "--size": `${item.size}px`, transform: "translateY(-300px)" }}
        >
          {item.dressed ? <Character agent={item.agent} /> : <Blob agent={item.agent} size="100%" delay={index * 0.4} />}
        </span>
      ))}
    </div>
  );
}
