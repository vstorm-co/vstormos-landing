"use client";

import { useEffect, useState, type RefObject } from "react";

import type { Playing, SceneLink } from "@/components/scenes/load";

/** Loads a scene shortly before it scrolls into view, and rests it whenever it is off screen. */
export function usePlaying(canvas: RefObject<HTMLCanvasElement | null>, start: (canvas: HTMLCanvasElement) => Promise<Playing>): void {
  useEffect(() => {
    const element = canvas.current;
    if (element === null) return;
    let playing: Playing | undefined;
    let gone = false;
    let seen = false;

    const view = new IntersectionObserver(([entry]) => {
      seen = entry?.isIntersecting ?? false;
      if (playing) playing.paused = !seen;
    });
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        near.disconnect();
        start(element).then(
          (started) => {
            if (gone) return started.stop();
            playing = started;
            playing.paused = !seen;
            element.dataset.playing = "";
          },
          // The scene is decoration: the page reads the same without it.
          (error: unknown) => console.warn(error),
        );
      },
      { rootMargin: "900px 0px" },
    );
    view.observe(element);
    near.observe(element);

    return () => {
      gone = true;
      view.disconnect();
      near.disconnect();
      playing?.stop();
      delete element.dataset.playing;
    };
  }, [canvas, start]);
}

/** One link per mounted scene, kept for as long as the scene is on the page. */
export function useSceneLink(create: () => SceneLink): SceneLink {
  const [link] = useState(create);
  return link;
}
