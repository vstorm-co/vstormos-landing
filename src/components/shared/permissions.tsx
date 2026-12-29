"use client";

import { Check, Pause, X, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { ServiceIcon, type LogoName } from "@/components/brand-icon";
import { Scene } from "@/components/scenes/scene";
import { useSceneLink } from "@/components/scenes/use-playing";
import { Section } from "@/components/shared/section";

const LEVELS: readonly { name: string; color: string; Icon: LucideIcon }[] = [
  { name: "Off", color: "#e1e3e9", Icon: X },
  { name: "Read", color: "#5fe0b4", Icon: Check },
  { name: "Ask me", color: "#ffc24b", Icon: Pause },
  { name: "Go", color: "#5fe0b4", Icon: Check },
];

/** What the agent may do with each tool, one line per level. */
const TOOLS: readonly { logo: LogoName; name: string; start: number; can: readonly string[] }[] = [
  { logo: "gmail", name: "Gmail", start: 2, can: ["Can’t open your inbox", "Reads customer emails", "Drafts replies. You press send.", "Replies to customers"] },
  { logo: "gsheets", name: "Google Sheets", start: 1, can: ["Can’t open your sheets", "Looks up prices", "Suggests changes to the price list", "Updates the price list"] },
  { logo: "stripe", name: "Stripe", start: 2, can: ["Can’t see payments", "Checks if an order is paid", "Prepares a refund. You approve.", "Refunds customers"] },
  { logo: "gcalendar", name: "Calendar", start: 0, can: ["Can’t see your calendar", "Finds a free slot", "Suggests a meeting. You confirm.", "Books meetings"] },
];

export function Permissions() {
  const [levels, setLevels] = useState<readonly number[]>(TOOLS.map((tool) => tool.start));
  const [budget, setBudget] = useState(40);
  const balloon = useSceneLink(() => ({ limit: 40 }));

  useEffect(() => {
    balloon.limit = budget;
    balloon.setLimit?.(budget);
  }, [balloon, budget]);

  return (
    <Section title="You stay in charge." lead="Change what Support may do. It follows from the very next message.">
      <div className="bento">
        <div className="card span-7 px-[18px] pb-[18px] pt-4 desk:px-[34px] desk:pb-7 desk:pt-[22px]">
          {TOOLS.map((tool, row) => (
            <div key={tool.name} className="flex flex-col gap-2.5 border-b border-ink/[0.08] py-3.5 last-of-type:border-0 desk:flex-1 desk:flex-row desk:items-center desk:gap-[18px] desk:py-[17px]">
              <b className="flex flex-1 items-center gap-2.5 text-[18px]">
                <ServiceIcon name={tool.logo} className="size-[26px]" />
                {tool.name}
              </b>
              <div role="group" aria-label={tool.name} className="grid grid-cols-4 rounded-2xl bg-key p-1 desk:w-[312px]">
                {LEVELS.map((level, index) => {
                  const on = levels[row] === index;
                  return (
                    <button
                      key={level.name}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setLevels(levels.map((value, at) => (at === row ? index : value)))}
                      className="min-h-11 rounded-xl text-[15px] font-semibold transition-colors"
                      style={{ background: on ? (index === 0 ? "#fff" : level.color) : "transparent" }}
                    >
                      {level.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          <div className="mt-3 rounded-[22px] bg-tile px-5 py-4">
            <div className="flex items-center justify-between">
              <b>Monthly budget</b>
              <b className="figure text-[30px]">${budget}</b>
            </div>
            <input type="range" min={10} max={200} step={10} value={budget} onChange={(event) => setBudget(Number(event.target.value))} aria-label="Monthly budget in dollars" className="slider text-[#cfd3dc]" style={{ "--thumb": "#101216" }} />
          </div>
        </div>
        <div className="card span-5 justify-end px-3.5 pb-3.5 pt-5 desk:px-[26px] desk:pb-[26px] desk:pt-[30px]" style={{ background: "#dfeaff" }}>
          <Scene name="balloon" crop={[70, 165, 860, 560]} link={balloon} className="-mx-3.5 -mt-5 mb-3 desk:-mx-[26px] desk:-mt-[30px] desk:mb-4" />
          <ul aria-live="polite" className="grid gap-2">
            {TOOLS.map((tool, row) => {
              const value = levels[row] ?? 0;
              const level = LEVELS[value];
              return level === undefined ? null : (
                <li key={tool.name} className="flex min-h-14 items-center gap-2.5 rounded-[17px] bg-white px-4 py-3 font-medium">
                  <span className="grid size-7 flex-none place-items-center rounded-full transition-colors" style={{ background: level.color }}>
                    <level.Icon aria-hidden className="size-4" strokeWidth={3} />
                  </span>
                  {tool.can[value]}
                </li>
              );
            })}
          </ul>
          <p className="mx-1.5 mb-0.5 mt-4 text-center text-[16.5px] leading-snug">Stops at ${budget} a month. Every step is on record.</p>
        </div>
      </div>
    </Section>
  );
}
