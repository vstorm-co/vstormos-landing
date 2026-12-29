"use client";

import { useCallback, useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from "react";

import { playFixed, type FixedName, type SceneLink } from "@/components/scenes/load";
import { usePlaying, useSceneLink } from "@/components/scenes/use-playing";
import { forTouch, isNarrow, useNarrow } from "@/lib/use-narrow";

/** Left, top, width and height of the visible part of a 1280 by 760 drawing. */
export type Crop = readonly [number, number, number, number];

function useFixedScene(name: FixedName, link: SceneLink): RefObject<HTMLCanvasElement | null> {
  const canvas = useRef<HTMLCanvasElement>(null);
  const start = useCallback(
    (element: HTMLCanvasElement) => {
      link.narrow = isNarrow();
      return playFixed(name, element, link);
    },
    [link, name],
  );
  usePlaying(canvas, start);
  return canvas;
}

function cropVars([left, top, width, height]: Crop, prefix: string): Record<string, string> {
  return {
    [`--${prefix}ratio`]: String(width / height),
    [`--${prefix}scale`]: `${(1280 / width) * 100}%`,
    [`--${prefix}left`]: `${(-left / width) * 100}%`,
    [`--${prefix}top`]: `${(-top / height) * 100}%`,
  };
}

/** A scene, cropped to `crop`. `phone` is a tighter crop, so the drawing stays large enough to read. */
export function Scene({ name, crop, phone = crop, link, className = "", style }: { name: FixedName; crop: Crop; phone?: Crop; link?: SceneLink; className?: string; style?: CSSProperties }) {
  const own = useSceneLink(() => ({}));
  const canvas = useFixedScene(name, link ?? own);
  return (
    <div aria-hidden className={`scene ${className}`} style={{ ...cropVars(crop, "wide-"), ...cropVars(phone, "phone-"), ...style }}>
      <canvas ref={canvas} />
    </div>
  );
}

export function SceneHead({ title, lead, dark = false }: { title: ReactNode; lead: string; dark?: boolean }) {
  const narrow = useNarrow();
  return (
    <div className="mx-auto flex max-w-[900px] flex-col items-center gap-3.5 px-5 text-center desk:gap-[18px]">
      <h2 className="title">{title}</h2>
      <p className="lead text-balance" style={dark ? { color: "#d5d9e6" } : undefined}>
        {narrow ? forTouch(lead) : lead}
      </p>
    </div>
  );
}

/** A scene that stays on screen while the visitor scrolls through it; the scroll is its clock. */
export function ScrollScene({ name, color, label, screens = 1.85, children }: { name: FixedName; color: string; label: string; /** How many screens of scrolling the scene takes. */ screens?: number; children?: ReactNode }) {
  const track = useRef<HTMLElement>(null);
  const link = useSceneLink(() => ({ progress: 0 }));
  const canvas = useFixedScene(name, link);

  useScrollProgress(
    track,
    useCallback(
      (progress) => {
        link.progress = progress;
        // On a phone the drawing is wider than the screen, so the view travels along it.
        if (canvas.current !== null) canvas.current.style.translate = isNarrow() ? `${(0.5 - progress) * 65}vw 0` : "";
      },
      [canvas, link],
    ),
  );

  return (
    <section ref={track} aria-label={label} className="relative mt-[92px] desk:mt-[150px]" style={{ height: `${screens * 100}svh` }}>
      <div className="sticky top-0 grid h-svh grid-cols-[100%] place-items-center overflow-hidden" style={{ background: color }}>
        <canvas ref={canvas} aria-hidden className="col-start-1 row-start-1 h-auto w-[165vw] max-w-none desk:w-[max(100vw,168.5svh)]" style={{ touchAction: "pan-y" }} />
        {children ? <div className="pointer-events-none z-10 col-start-1 row-start-1 self-start pt-[104px]">{children}</div> : null}
      </div>
    </section>
  );
}

/** Calls `onProgress` with 0 to 1 while the visitor scrolls through `track`. */
export function useScrollProgress(track: RefObject<HTMLElement | null>, onProgress: (progress: number) => void): void {
  useEffect(() => {
    const measure = () => {
      const bounds = track.current?.getBoundingClientRect();
      if (bounds !== undefined) onProgress(Math.max(0, Math.min(1, -bounds.top / (bounds.height - window.innerHeight))));
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [onProgress, track]);
}
