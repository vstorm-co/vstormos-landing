"use client";

import type { ReactNode } from "react";

import { TabFolder, type FolderTab } from "@/components/folders/tab-folder";
import { FluidScene } from "@/components/scenes/fluid-scene";
import { Section } from "@/components/shared/section";
import { forTouch, useNarrow } from "@/lib/use-narrow";

/** Title and sentence in one row above a wide screen. */
function Wide({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  const narrow = useNarrow();
  return (
    <div className="row-span-full flex min-h-0 flex-col gap-3 desk:col-span-full desk:gap-6">
      <div className="flex flex-col gap-1.5 desk:flex-row desk:items-baseline desk:justify-between desk:gap-10">
        <h2 className="text-[25px] font-semibold leading-[1.05] tracking-[-0.04em] desk:whitespace-nowrap desk:text-[clamp(28px,2.7vw,40px)]">{title}</h2>
        <p className="text-[15px] leading-snug text-ink/80 desk:text-right desk:text-[17.5px]">{narrow ? forTouch(body) : body}</p>
      </div>
      <div className="folder-screen flex-1">{children}</div>
    </div>
  );
}

const PLUG: readonly FolderTab[] = [
  {
    id: "plan-plug",
    label: "Plug it in",
    agent: 0,
    render: () => (
      <Wide title="Runs on the plan you already pay for." body="Click a plug. One cable wakes up the whole team.">
        <div className="relative min-h-0 flex-1">
          <p className="sr-only">Claude, ChatGPT, Gemini, Grok, Kimi, Devin, Copilot, Meta AI</p>
          <FluidScene name="plugs" className="absolute inset-0 h-full" />
        </div>
      </Wide>
    ),
  },
];

/** The AI plans as plugs on cables, in a folder of their own above the pile. */
export function PlugFolder() {
  return (
    <Section className="!pt-16 desk:!pt-[110px]">
      <TabFolder tabs={PLUG} label="Your AI plan" className="solo" />
    </Section>
  );
}
