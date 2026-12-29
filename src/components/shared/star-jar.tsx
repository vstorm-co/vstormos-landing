"use client";

import { FluidScene } from "@/components/scenes/fluid-scene";
import type { SceneLink } from "@/components/scenes/load";
import { useSceneLink } from "@/components/scenes/use-playing";
import { linkProps } from "@/components/shared/links";
import { links } from "@/content";
import { useGithubStars } from "@/lib/use-github-stars";

function Jar({ count }: { count: number }) {
  const link = useSceneLink((): SceneLink => ({ count }));
  return <FluidScene name="jar" link={link} className="h-[330px] flex-1" />;
}

/** The live star count as stars falling into a jar. The scene starts over when the count changes. */
export function StarJar() {
  const label = useGithubStars();
  const count = Number(label.replace(/\D/g, ""));
  return (
    <a {...linkProps(links.repo)} className="card span-4 !bg-[#1b1f4d] text-white">
      <span className="sr-only">{label} stars on GitHub</span>
      <Jar key={count} count={count} />
    </a>
  );
}
