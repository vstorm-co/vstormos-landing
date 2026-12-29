"use client";

import { useCallback, useRef, type ReactNode } from "react";

import { playFluid, type FluidName, type SceneLink } from "@/components/scenes/load";
import { useScrollProgress } from "@/components/scenes/scene";
import { usePlaying, useSceneLink } from "@/components/scenes/use-playing";
import { useNarrow } from "@/lib/use-narrow";

/** A scene that lays itself out for the box it is given. */
export function FluidScene({ name, link, className = "" }: { name: FluidName; link?: SceneLink; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const own = useSceneLink(() => ({}));
  const shared = link ?? own;
  usePlaying(
    canvas,
    useCallback((element: HTMLCanvasElement) => playFluid(name, element, shared), [name, shared]),
  );
  return <canvas ref={canvas} aria-hidden className={`block w-full cursor-pointer ${className}`} style={{ touchAction: "pan-y" }} />;
}

/** Soft dots behind the top of a page. They move away from the pointer and fade behind the opening paragraph. */
export function DotsBackdrop() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const link = useSceneLink(() => ({}));
  const start = useCallback(
    (element: HTMLCanvasElement) => {
      const section = element.closest("section");
      if (section === null) throw new Error("The dots belong inside a section");
      link.texts = () => {
        const from = element.getBoundingClientRect();
        return [...section.querySelectorAll("h1 ~ p, [data-title] ~ p")].map((text) => {
          const box = text.getBoundingClientRect();
          return { x: box.left - from.left, y: box.top - from.top, w: box.width, h: box.height };
        });
      };
      return playFluid("dots", element, link, section);
    },
    [link],
  );
  usePlaying(canvas, start);
  return <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 block size-full" />;
}

/** `wide` on a large screen; on a phone the same story drawn for a tall screen. */
export function PhoneScroll({ name, label, screens, wide }: { name: FluidName; label: string; screens: number; wide: ReactNode }) {
  return useNarrow() ? <TallScroll name={name} label={label} screens={screens} /> : wide;
}

function TallScroll({ name, label, screens }: { name: FluidName; label: string; screens: number }) {
  const track = useRef<HTMLElement>(null);
  const link = useSceneLink(() => ({ progress: 0 }));
  useScrollProgress(
    track,
    useCallback(
      (progress) => {
        link.progress = progress;
      },
      [link],
    ),
  );
  return (
    <section ref={track} aria-label={label} className="relative mt-[92px]" style={{ height: `${screens * 100}svh` }}>
      <FluidScene name={name} link={link} className="sticky top-0 h-svh" />
    </section>
  );
}
