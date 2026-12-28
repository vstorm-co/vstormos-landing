"use client";

import { useState } from "react";

import { Asks, FolderLayout, Readout, ScreenBar } from "@/components/folders/folder-parts";
import type { StageProps } from "@/components/folders/folder-stack";
import { BusyCity } from "@/components/folders/visual-city";
import { MoneyStreams } from "@/components/folders/visual-money";
import { useAutoplay } from "@/lib/use-autoplay";

const VISUALS = [
  { ask: "When are we busiest?", title: "Orders this week" },
  { ask: "Where does every $100 go?", title: "Money in, money out" },
  { ask: "Why are there tides?", title: "Sun, Moon and sea" },
] as const;

const LUNAR_DAYS = 29.5;
/** The Sun raises a little under half the tide the Moon does. */
const SUN_SHARE = 0.46;
const EARTH = { x: 380, y: 170, radius: 52 };
const ORBIT = 132;

const PHASES = [
  { until: 3, name: "New moon", note: "Sun and Moon pull together. The tides are strongest." },
  { until: 11.5, name: "Half moon", note: "The Sun pulls sideways. The tides are weakest around day 7." },
  { until: 18, name: "Full moon", note: "In one line again. The tides are strong." },
  { until: 26, name: "Half moon", note: "The Sun pulls sideways. The tides are weakest around day 22." },
  { until: 30, name: "New moon", note: "Lining up again. The tides grow." },
] as const;

function Tides() {
  const [day, setDay] = useState(4);
  const angle = (day / LUNAR_DAYS) * 2 * Math.PI;
  // A tide has two bulges, so both pulls add up at double the angle.
  const pullX = Math.cos(2 * angle) + SUN_SHARE;
  const pullY = Math.sin(2 * angle);
  const strength = Math.hypot(pullX, pullY);
  const tilt = (Math.atan2(pullY, pullX) / 2) * (180 / Math.PI);
  const phase = PHASES.find((item) => day < item.until) ?? PHASES[4];
  const moon = { x: EARTH.x - ORBIT * Math.cos(angle), y: EARTH.y + ORBIT * Math.sin(angle) };

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#141b33] p-3.5 text-white desk:p-7">
      <Readout>
        Day {day}: {phase.name}
      </Readout>
      <p className="mt-1 min-h-[40px] text-[14.5px] leading-snug text-white/80 desk:min-h-[26px] desk:text-[17px]">{phase.note}</p>
      <svg viewBox="0 0 640 340" role="img" aria-label={`The Moon on day ${day} and the tides it raises`} className="min-h-0 w-full flex-1">
        <circle cx="-30" cy="170" r="110" fill="#ffc24b" />
        {[110, 140, 170, 200, 230].map((y) => (
          <path key={y} d={`M96 ${y}h54`} stroke="#ffc24b" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 9" opacity=".7" />
        ))}
        <circle cx={EARTH.x} cy={EARTH.y} r={ORBIT} fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
        <ellipse cx={EARTH.x} cy={EARTH.y} rx={EARTH.radius + 8 + 23 * strength} ry={EARTH.radius + 8 - 2 * strength} transform={`rotate(${-tilt} ${EARTH.x} ${EARTH.y})`} fill="#6fb2ff" />
        <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.radius} fill="#2f8f6b" />
        <path d={`M${EARTH.x - 38} ${EARTH.y - 14}q18-24 40-14t8 24-26 12-22-22zM${EARTH.x + 2} ${EARTH.y + 26}q16-10 28 0t-8 18-20-18z`} fill="#8fdcae" />
        <circle cx={moon.x} cy={moon.y} r="19" fill="#c9cede" />
        <path d={`M${moon.x} ${moon.y - 19}a19 19 0 0 0 0 38z`} fill="#f7f4e8" />
      </svg>
      <input type="range" min={0} max={29} value={day} onChange={(event) => setDay(Number(event.target.value))} aria-label="Day of the lunar month" className="slider text-white/25" style={{ "--thumb": "#ffc24b" }} />
    </div>
  );
}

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
        {current === 0 ? <BusyCity running={running} /> : current === 1 ? <MoneyStreams running={running} /> : <Tides />}
      </div>
    </FolderLayout>
  );
}
