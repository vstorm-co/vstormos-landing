"use client";

import { DeskPlan } from "@/components/folders/app-desks";
import { StockRoom } from "@/components/folders/app-stock";
import { DeliveryTown } from "@/components/folders/app-town";
import { Asks, FolderLayout, ScreenBar } from "@/components/folders/folder-parts";
import type { StageProps } from "@/components/folders/folder-stack";
import { useAutoplay } from "@/lib/use-autoplay";

const APPS = [
  { ask: "Show me what’s running low.", title: "Stock room" },
  { ask: "Show me where our vans are.", title: "Deliveries" },
  { ask: "Show me who’s in the office.", title: "Desk plan" },
] as const;

export function AppsStage({ running }: StageProps) {
  const [current, choose] = useAutoplay({ count: APPS.length, every: 11000, running });
  const app = APPS[current] ?? APPS[0];

  return (
    <FolderLayout
      title="Say it, and it’s an app."
      body="Agents build small web apps your whole company can open on a phone or a laptop. Ask for a change and the link stays the same."
      controls={<Asks label="Apps to build" asks={APPS.map((item) => item.ask)} current={current} onPick={choose} />}
    >
      {/* Playing with an app holds the autoplay, so it does not change under the visitor's finger. */}
      <div key={app.title} onPointerDown={() => choose(current)} className="flex h-full flex-col">
        <ScreenBar title={app.title}>
          <span className="flex items-center gap-2 whitespace-nowrap text-[14px] font-medium text-ok">
            <i className="size-2 rounded-full bg-ok" /> Live
          </span>
        </ScreenBar>
        {current === 0 ? <StockRoom running={running} /> : current === 1 ? <DeliveryTown running={running} /> : <DeskPlan running={running} />}
      </div>
    </FolderLayout>
  );
}
