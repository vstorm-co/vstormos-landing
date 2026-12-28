"use client";

import { useRef, useState } from "react";

import { AGENT_INDEXES, AGENTS, Blob, Character, type AgentIndex } from "@/components/shared/character";
import { asset } from "@/lib/site";
import { useAutoplay } from "@/lib/use-autoplay";
import { useVisible } from "@/lib/use-visible";

/** Hours run from 6 to 30, so 26.25 is a quarter past two the next morning. */
const EVENTS: readonly { hour: number; agent: AgentIndex; title: string; body: string }[] = [
  { hour: 6.5, agent: 4, title: "Your morning brief is ready", body: "Three things need you today. The rest can wait." },
  { hour: 9.25, agent: 1, title: "14 questions answered", body: "Two need a person. They are in your inbox." },
  { hour: 12.5, agent: 0, title: "The sales page is up to date", body: "Saturday was the best day of the month." },
  { hour: 15.75, agent: 2, title: "Found the sign-up bug", body: "The fix is tested and waits for your yes." },
  { hour: 18.5, agent: 3, title: "Have a good evening", body: "I’ll go through the 40 supplier quotes tonight." },
  { hour: 22, agent: 3, title: "27 of 40 quotes read", body: "Two suppliers are cheaper than yours." },
  { hour: 26.25, agent: 2, title: "Tests are still running", body: "212 passed so far. Nothing needs you." },
  { hour: 29.5, agent: 0, title: "Checked the numbers twice", body: "The board report is ready for the morning." },
];

const between = (value: number) => Math.max(0, Math.min(1, value));

/** How much of each sky shows at a given hour; the night lies underneath and is always there. */
const SKIES: readonly { file: string; opacity: (hour: number) => number }[] = [
  { file: "sky-dawn", opacity: (hour) => between(1 - (hour - 7.5) / 1.5) + between((hour - 28.8) / 1.2) },
  { file: "sky-day", opacity: (hour) => Math.min(between((hour - 7) / 1.5), between((18 - hour) / 1.2)) },
  { file: "sky-dusk", opacity: (hour) => Math.min(between(hour - 16.5), between((21.5 - hour) / 1.5)) },
];

function clock(hour: number): string {
  const minutes = Math.round(hour * 60) % (24 * 60);
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

function eventAt(hour: number): number {
  return Math.max(0, EVENTS.findLastIndex((event) => hour >= event.hour - 0.01));
}

export function AroundTheClock() {
  const stage = useRef<HTMLDivElement>(null);
  const visible = useVisible(stage, "-25% 0px -25% 0px");
  const [auto, setAuto] = useAutoplay({ count: EVENTS.length, every: 4200, running: visible, keep: true, start: 1 });
  /** Set once a visitor drags the sun; from then on the clock is theirs. */
  const [dragged, setDragged] = useState<number | null>(null);

  const event = EVENTS[dragged === null ? auto : eventAt(dragged)];
  if (event === undefined) throw new Error("No event for this hour");
  const hour = dragged ?? event.hour;
  const sunUp = hour < 20;
  const arc = sunUp ? (hour - 5) / 15.5 : (hour - 19) / 11.5;

  function drag(next: number): void {
    setDragged(next);
    setAuto(eventAt(next));
  }

  return (
    <section className="section">
      <div ref={stage} className="relative isolate mx-2.5 h-[760px] overflow-hidden rounded-[34px] bg-[#0a0d18] text-white desk:mx-6 desk:h-[880px] desk:rounded-[48px]">
        <div aria-hidden className="absolute inset-0 -z-10">
          <img src={asset("/art/sky-night.webp")} alt="" loading="lazy" className="sky" />
          {SKIES.map((sky) => (
            <img key={sky.file} src={asset(`/art/${sky.file}.webp`)} alt="" loading="lazy" className="sky" style={{ opacity: sky.opacity(hour) }} />
          ))}
          <div className="absolute inset-0 bg-[linear-gradient(rgb(8_11_26/0.62),rgb(8_11_26/0)_52%,rgb(6_8_16/0.5))]" />
          <div
            className="absolute size-[70px] -translate-1/2 transition-[left,top] duration-700 desk:size-32"
            style={{ left: `${6 + arc * 88}%`, top: `${58 - Math.sin(arc * Math.PI) * 20}%`, transitionDuration: dragged === null ? undefined : "80ms" }}
          >
            {(["sun", "moon"] as const).map((disc) => (
              <img key={disc} src={asset(`/art/${disc}.png`)} alt="" className="absolute inset-0 size-full transition-opacity duration-700 [image-rendering:pixelated]" style={{ opacity: (disc === "sun") === sunUp ? 1 : 0 }} />
            ))}
          </div>
        </div>
        <div className="flex h-full flex-col items-center px-4 pb-[18px] pt-10 text-center desk:px-10 desk:pb-[34px] desk:pt-[70px]">
          <h2 className="title">
            They don’t keep
            <br />
            office hours.
          </h2>
          <p className="mt-4 desk:text-[20px]">Drag the sun and see who’s working.</p>
          <div className="mt-auto w-full max-w-[900px]">
            <div aria-live="off" className="mx-auto mb-[22px] min-h-[136px] w-full rounded-[26px] bg-white px-[18px] py-[17px] text-left text-ink shadow-[0_30px_60px_-20px_rgb(4_6_16/0.7)] desk:mb-[34px] desk:min-h-[128px] desk:w-[480px] desk:px-[26px] desk:py-[22px]">
              <span className="flex items-center justify-between">
                <span className="flex items-center gap-2.5">
                  <Blob agent={event.agent} size={32} />
                  <b>{AGENTS[event.agent].name}</b>
                </span>
                <span className="text-[16px] tabular-nums text-muted">{clock(hour)}</span>
              </span>
              <b className="mt-[11px] block text-[21px] leading-[1.15] tracking-[-0.03em] desk:text-[25px]">{event.title}</b>
              <span className="mt-[5px] block text-[16px] leading-snug text-body">{event.body}</span>
            </div>
            <div aria-hidden className="flex h-[70px] items-end justify-around desk:h-[138px] desk:justify-center desk:gap-[26px]">
              {AGENT_INDEXES.map((agent) => {
                const working = agent === event.agent;
                const awake = working || (hour > 8 && hour < 18.5);
                return (
                  <span
                    key={agent}
                    className={`block w-[min(19%,92px)] origin-bottom transition-transform duration-500 ease-spring desk:w-[150px] ${awake ? "" : "asleep"}`}
                    style={{ transform: working ? "translateY(-14px) scale(1.12)" : "translateY(10px) scale(0.92)" }}
                  >
                    <Character agent={agent} />
                  </span>
                );
              })}
            </div>
            <div className="relative rounded-[30px] bg-[rgb(8_11_24/0.66)] px-[18px] pb-3 pt-1.5 desk:px-7 desk:pb-3.5 desk:pt-2">
              <input
                type="range"
                min={6}
                max={30}
                step={0.25}
                value={hour}
                onChange={(change) => drag(Number(change.target.value))}
                aria-label="Time of day"
                aria-valuetext={`${clock(hour)}, ${AGENTS[event.agent].name}: ${event.title}`}
                className="slider text-white/30"
                style={{ "--thumb": sunUp ? "#ffc24b" : "#c9d4ee" }}
              />
              <div aria-hidden className="flex justify-between text-[15px] text-[#e2e6f5]">
                {["06:00", "12:00", "18:00", "00:00", "06:00"].map((label, index) => (
                  <span key={index}>{label}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
