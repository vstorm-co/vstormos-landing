"use client";

import { Check } from "lucide-react";

import { ServiceIcon, type LogoName } from "@/components/brand-icon";
import { FolderLayout, ScreenBar } from "@/components/folders/folder-parts";
import type { StageProps } from "@/components/folders/folder-stack";
import { Blob, type AgentIndex } from "@/components/shared/character";
import { useAutoplay } from "@/lib/use-autoplay";

interface Routine {
  name: string;
  agent: AgentIndex;
  /** Indexes into `DAYS`. */
  days: readonly number[];
}

const ROUTINES: readonly Routine[] = [
  { name: "Morning brief", agent: 0, days: [0, 1, 2, 3, 4] },
  { name: "Stock check", agent: 2, days: [0, 3] },
  { name: "Newsletter", agent: 4, days: [4] },
  { name: "Website check", agent: 3, days: [5, 6] },
];

/** What a visitor finds on each day; `routine` indexes `ROUTINES`. Sample content. */
const DAYS: readonly { short: string; full: string; routine: number; time: string; to: LogoName; title: string; lines: readonly string[] }[] = [
  { short: "M", full: "Monday", routine: 1, time: "10:00", to: "gsheets", title: "Three things to reorder", lines: ["Oak lamps, 4 left", "Gift boxes, 11 left", "Blue thread, 2 left"] },
  { short: "T", full: "Tuesday", routine: 0, time: "08:00", to: "slack", title: "A quiet day, one decision", lines: ["Pick the spring cover", "Call with Leo at 11:00", "Two replies are ready"] },
  { short: "W", full: "Wednesday", routine: 0, time: "08:00", to: "slack", title: "Two meetings before lunch", lines: ["Notes for both are ready", "Ines signed the offer", "The courier comes at 14:00"] },
  { short: "T", full: "Thursday", routine: 1, time: "10:00", to: "gsheets", title: "Oak lamps are back", lines: ["40 lamps arrived", "Gift boxes, 9 left", "Everything else is fine"] },
  { short: "F", full: "Friday", routine: 2, time: "09:00", to: "gmail", title: "The newsletter is ready", lines: ["Subject: The lamp is back", "Three short stories", "Waits for your yes"] },
  { short: "S", full: "Saturday", routine: 3, time: "07:00", to: "gmail", title: "All 24 pages work", lines: ["No broken links", "The shop loads fast", "Nothing for you to do"] },
  { short: "S", full: "Sunday", routine: 3, time: "07:00", to: "gmail", title: "One link fixed", lines: ["The size guide had moved", "It points to the new page", "Enjoy your Sunday"] },
];

export function RoutinesStage({ running }: StageProps) {
  const [current, choose] = useAutoplay({ count: DAYS.length, every: 2600, running, start: 4 });
  const day = DAYS[current];
  const routine = day === undefined ? undefined : ROUTINES[day.routine];
  if (day === undefined || routine === undefined) throw new Error(`No routine for day ${current}`);

  return (
    <FolderLayout
      title="Work that starts without you."
      body="Give an agent a time, and it does the job every day, every Friday or whenever something happens. The result is waiting where you want it."
      controls={
        <div role="group" aria-label="Day of the week" className="grid grid-cols-7 gap-1 desk:gap-1.5">
          {DAYS.map((item, index) => (
            <button
              key={item.full}
              type="button"
              aria-label={item.full}
              aria-pressed={index === current}
              onClick={() => choose(index)}
              className="min-h-11 rounded-[14px] bg-white/55 text-[16px] font-semibold transition-colors duration-300 hover:bg-white/80 aria-pressed:bg-ink aria-pressed:text-white desk:min-h-[56px] desk:text-[18px]"
            >
              {item.short}
            </button>
          ))}
        </div>
      }
    >
      <ScreenBar title={day.full}>
        <span className="text-[14px] text-muted">{day.time}</span>
      </ScreenBar>
      <div className="flex min-h-0 flex-1 flex-col gap-3 p-3 desk:gap-5 desk:p-6">
        <div key={day.full} className="enter flex min-h-0 flex-1 flex-col justify-center rounded-[20px] bg-[#fff1e4] p-4 desk:rounded-[26px] desk:p-7">
          <span className="flex items-center gap-2.5 text-[14.5px] desk:text-[16px]">
            <Blob agent={routine.agent} size={30} />
            <b>{routine.name}</b>
            <span className="ml-auto grid size-9 place-items-center rounded-xl bg-white">
              <ServiceIcon name={day.to} className="size-[18px]" />
            </span>
          </span>
          <b className="mt-2 block text-[24px] leading-[1.08] tracking-[-0.04em] desk:mt-4 desk:text-[38px]">{day.title}</b>
          <ul className="mt-2 grid gap-1 text-[15px] leading-snug text-body desk:mt-4 desk:gap-2 desk:text-[18px]">
            {day.lines.map((line) => (
              <li key={line} className="flex items-center gap-2.5">
                <Check aria-hidden className="size-4 flex-none text-[#b4500f]" strokeWidth={3} />
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div aria-hidden className="grid flex-none gap-1.5 text-[13.5px] desk:gap-2 desk:text-[15px]">
          {ROUTINES.map((item) => (
            <div key={item.name} className="grid grid-cols-[104px_minmax(0,1fr)] items-center gap-2 desk:grid-cols-[140px_minmax(0,1fr)]">
              <span className={item === routine ? "font-semibold" : "text-muted"}>{item.name}</span>
              <span className="grid grid-cols-7 gap-1 desk:gap-1.5">
                {DAYS.map((slot, index) => {
                  const planned = item.days.includes(index);
                  const now = planned && index === current;
                  return (
                    <span key={slot.full} className={`h-[18px] rounded-md transition-[background,transform] duration-300 desk:h-[24px] desk:rounded-lg ${now ? "scale-110 bg-ink" : planned ? "bg-peach" : index === current ? "bg-key" : "bg-tile"}`} />
                  );
                })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </FolderLayout>
  );
}
