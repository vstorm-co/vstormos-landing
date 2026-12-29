"use client";

import { Asks, FolderLayout, ScreenBar } from "@/components/folders/folder-parts";
import type { StageProps } from "@/components/folders/folder-stack";
import { BusyCity } from "@/components/folders/visual-city";
import { OrdersGlobe } from "@/components/folders/visual-globe";
import { MoneyStreams } from "@/components/folders/visual-money";
import { useAutoplay } from "@/lib/use-autoplay";

/** The first one is what a visitor sees before picking a question. */
const VISUALS = [
  { ask: "Where do our orders go?", title: "Orders around the world", Visual: OrdersGlobe },
  { ask: "When are we busiest?", title: "Orders this week", Visual: BusyCity },
  { ask: "Where does every $100 go?", title: "Money in, money out", Visual: MoneyStreams },
] as const;

export function VisualsStage({ running }: StageProps) {
  const [current, choose] = useAutoplay({ count: VISUALS.length, every: 9500, running });
  const visual = VISUALS[current] ?? VISUALS[0];

  return (
    <FolderLayout
      title="Some answers are better drawn."
      body="Ask a question and get a chart, a diagram or a small model you can play with. Touch it and see for yourself."
      controls={<Asks label="Questions to draw" asks={VISUALS.map((item) => item.ask)} current={current} onPick={choose} />}
    >
      <div key={visual.title} onPointerDown={() => choose(current)} onKeyDown={() => choose(current)} className="flex h-full flex-col">
        <ScreenBar title={visual.title} />
        <visual.Visual running={running} />
      </div>
    </FolderLayout>
  );
}
