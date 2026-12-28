"use client";

import { useState } from "react";

import { Asks, FolderLayout, ScreenBar } from "@/components/folders/folder-parts";
import type { StageProps } from "@/components/folders/folder-stack";
import { useAutoplay } from "@/lib/use-autoplay";

const VISUALS = [
  { ask: "When does an electric van pay off?", title: "Petrol or electric" },
  { ask: "Why are there tides?", title: "Sun, Moon and sea" },
  { ask: "When are we busiest?", title: "Orders by hour" },
] as const;

function Readout({ children }: { children: React.ReactNode }) {
  return (
    <p aria-live="polite" className="text-[17px] font-semibold leading-tight tracking-[-0.02em] desk:text-[23px]">
      {children}
    </p>
  );
}

/* ---- electric van ---- */

/** Sample figures: the electric van costs more to buy and less for every mile, 260 working days a year. */
const EXTRA_PRICE = 8000;
const SAVED_PER_MILE = 0.22;
const WORK_DAYS = 260;
const YEARS = 7;
const START_PETROL = 300;
const START_ELECTRIC = 214;
/** Drawing units per dollar: the gap at year 0 stands for the extra price. */
const UNITS_PER_DOLLAR = (START_PETROL - START_ELECTRIC) / EXTRA_PRICE;

function inWords(years: number): string {
  const months = Math.round(years * 12);
  const whole = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [whole > 0 ? `${whole} ${whole === 1 ? "year" : "years"}` : "", rest > 0 ? `${rest} ${rest === 1 ? "month" : "months"}` : ""];
  return parts.filter(Boolean).join(" and ");
}

function VanChart() {
  const [miles, setMiles] = useState(60);
  const savedPerYear = SAVED_PER_MILE * WORK_DAYS * miles;
  const payoff = EXTRA_PRICE / savedPerYear;
  const x = (year: number) => 20 + (year / YEARS) * 600;
  const electricEnd = START_ELECTRIC - 24;
  const petrolEnd = START_PETROL - 24 - savedPerYear * YEARS * UNITS_PER_DOLLAR;
  const crossY = START_ELECTRIC - 24 * (payoff / YEARS);

  return (
    <div className="flex min-h-0 flex-1 flex-col p-3.5 desk:p-7">
      <Readout>
        At {miles} miles a day, <span className="text-ok">after {inWords(payoff)}.</span>
      </Readout>
      <svg viewBox="0 0 640 340" preserveAspectRatio="none" role="img" aria-label={`Total cost of a petrol and an electric van over ${YEARS} years`} className="my-2 min-h-0 w-full flex-1 overflow-hidden">
        <path d={`M${x(payoff)} ${crossY}L${x(YEARS)} ${petrolEnd}V${electricEnd}Z`} fill="#5fe0b4" opacity=".55" />
        <path d="M20 320H620" stroke="#d5d8df" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d={`M20 ${START_PETROL}L620 ${petrolEnd}`} stroke="#8d919c" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path d={`M20 ${START_ELECTRIC}L620 ${electricEnd}`} stroke="#0c7f5c" strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path d={`M${x(payoff)} ${crossY}V320`} stroke="#101216" strokeWidth="2.5" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="flex flex-wrap gap-x-5 text-[14px] text-muted desk:text-[15.5px]">
        <span className="flex items-center gap-2">
          <i className="h-1.5 w-5 rounded-full bg-[#8d919c]" /> Petrol
        </span>
        <span className="flex items-center gap-2">
          <i className="h-1.5 w-5 rounded-full bg-ok" /> Electric
        </span>
        <span className="ml-auto">Total cost over {YEARS} years</span>
      </div>
      <input type="range" min={25} max={120} step={5} value={miles} onChange={(event) => setMiles(Number(event.target.value))} aria-label="Miles a day" className="slider mt-1 text-[#d5f5e9]" style={{ "--thumb": "#0c7f5c" }} />
    </div>
  );
}

/* ---- tides ---- */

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

/* ---- busiest hours ---- */

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const;
const HOURS = [9, 10, 11, 12, 13, 14, 15, 16] as const;
/** Sample orders per hour, one row per weekday. */
const ORDERS: readonly (readonly number[])[] = [
  [6, 9, 14, 22, 19, 12, 10, 7],
  [5, 11, 16, 25, 21, 13, 9, 8],
  [7, 10, 18, 27, 24, 15, 12, 9],
  [8, 14, 23, 38, 34, 20, 14, 11],
  [9, 13, 21, 31, 26, 17, 11, 6],
];
const MOST = 38;

function BusyHours() {
  const [cell, setCell] = useState({ day: 3, hour: 3 });
  const count = ORDERS[cell.day]?.[cell.hour] ?? 0;
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 p-3.5 desk:gap-5 desk:p-7">
      <Readout>
        {count === MOST ? "Thursday at noon. " : `${WEEK[cell.day]} at ${HOURS[cell.hour]}:00. `}
        <span className="text-ok">{count} orders an hour.</span>
      </Readout>
      <div className="grid min-h-0 flex-1 grid-cols-[34px_repeat(8,minmax(0,1fr))] grid-rows-[repeat(5,minmax(0,1fr))_20px] gap-1 text-[13px] text-muted desk:grid-cols-[46px_repeat(8,minmax(0,1fr))] desk:gap-1.5 desk:text-[15px]">
        {WEEK.map((name, day) => (
          <div key={name} className="contents">
            <span className="self-center">{name}</span>
            {HOURS.map((hour, index) => {
              const orders = ORDERS[day]?.[index] ?? 0;
              const picked = cell.day === day && cell.hour === index;
              return (
                <button
                  key={hour}
                  type="button"
                  aria-label={`${name} ${hour}:00, ${orders} orders`}
                  aria-pressed={picked}
                  onClick={() => setCell({ day, hour: index })}
                  onPointerEnter={() => setCell({ day, hour: index })}
                  className="pop rounded-[8px] transition-shadow desk:rounded-xl"
                  style={{ background: `color-mix(in oklab, #0c7f5c ${Math.round((orders / MOST) * 100)}%, #e2f7ee)`, boxShadow: picked ? "0 0 0 3px #101216" : undefined, animationDelay: `${(day + index) * 28}ms` }}
                />
              );
            })}
          </div>
        ))}
        <span />
        {HOURS.map((hour) => (
          <span key={hour} className="text-center">
            {hour}
          </span>
        ))}
      </div>
    </div>
  );
}

export function VisualsStage({ running }: StageProps) {
  const [current, choose] = useAutoplay({ count: VISUALS.length, every: 6500, running });
  const visual = VISUALS[current] ?? VISUALS[0];

  return (
    <FolderLayout
      title="Some answers are better drawn."
      body="Ask a question and get a chart, a diagram or a small model you can move. Drag the slider and see for yourself."
      controls={<Asks label="Questions to draw" asks={VISUALS.map((item) => item.ask)} current={current} onPick={choose} />}
    >
      <div key={visual.title} onPointerDown={() => choose(current)} onKeyDown={() => choose(current)} className="flex h-full flex-col">
        <ScreenBar title={visual.title} />
        {current === 0 ? <VanChart /> : current === 1 ? <Tides /> : <BusyHours />}
      </div>
    </FolderLayout>
  );
}
