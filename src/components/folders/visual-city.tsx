"use client";

import { useEffect, useState } from "react";

import { Readout } from "@/components/folders/folder-parts";
import { Character } from "@/components/shared/character";
import { useAutoplay } from "@/lib/use-autoplay";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const DAYS = [
  { short: "Mon", name: "Monday" },
  { short: "Tue", name: "Tuesday" },
  { short: "Wed", name: "Wednesday" },
  { short: "Thu", name: "Thursday" },
  { short: "Fri", name: "Friday" },
] as const;
const FIRST_HOUR = 9;
/** Sample orders per hour from 9:00, one row per weekday. */
const ORDERS: readonly (readonly number[])[] = [
  [6, 9, 14, 22, 19, 12, 10, 7],
  [5, 11, 16, 25, 21, 13, 9, 8],
  [7, 10, 18, 27, 24, 15, 12, 9],
  [8, 14, 23, 38, 34, 20, 14, 11],
  [9, 13, 21, 31, 26, 17, 11, 6],
];
const MOST = Math.max(...ORDERS.flat());

/** Half the width of a tile; a tile is twice as wide as it is deep. */
const HALF = 34;
const TALLEST = 176;
const ORIGIN = { x: 212, y: 196 };
/** The part of a tile a tower stands on; the rest is street. */
const FOOT = 0.8;

/** Shades from the calmest hour to the busiest: roof, left wall, right wall. */
const SHADES = [
  ["#e3ecff", "#c6d6fb", "#aec3f3"],
  ["#c9d9ff", "#a5bdf7", "#8ca8ec"],
  ["#a3b8ff", "#7f96f2", "#6a80e4"],
  ["#8377f3", "#6456e2", "#5245cb"],
] as const;
const PICKED = ["#ffd67a", "#ffb52e", "#f0982a"] as const;

const STOPS = [
  { day: 3, hour: 3 },
  { day: 0, hour: 3 },
  { day: 4, hour: 0 },
  { day: 2, hour: 4 },
  { day: 1, hour: 7 },
] as const;

/** The middle of a tile on the ground. */
function ground(day: number, hour: number): { x: number; y: number } {
  return { x: ORIGIN.x + (hour - day) * HALF, y: ORIGIN.y + ((hour + day + 1) * HALF) / 2 };
}

const TOWERS = ORDERS.flatMap((row, day) => row.map((orders, hour) => ({ day, hour, orders }))).sort((a, b) => a.day + a.hour - (b.day + b.hour));

/** From 0 to 1 the first time `running` is true. */
function useGrowth(running: boolean): number {
  const reduced = useReducedMotion();
  const [growth, setGrowth] = useState(0);

  useEffect(() => {
    if (!running || reduced) return;
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const progress = Math.min(1, (now - start) / 1300);
      setGrowth(progress);
      if (progress < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [reduced, running]);

  return reduced ? 1 : growth;
}

/** Each tower starts a little after the one behind it and settles with a small overshoot. */
function rise(growth: number, order: number): number {
  const t = Math.max(0, Math.min(1, (growth - order * 0.045) / 0.45));
  return t === 0 ? 0 : 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;
}

/** A week of orders as a small city: the busier the hour, the taller the tower. */
export function BusyCity({ running }: { running: boolean }) {
  const growth = useGrowth(running);
  const [stop, choose] = useAutoplay({ count: STOPS.length, every: 1900, running });
  const [own, setOwn] = useState<{ day: number; hour: number } | null>(null);
  const picked = own ?? STOPS[stop] ?? STOPS[0];
  const orders = ORDERS[picked.day]?.[picked.hour] ?? 0;
  const seat = ground(picked.day, picked.hour);
  const height = (value: number, day: number, hour: number) => 8 + (value / MOST) * TALLEST * rise(growth, day + hour);

  function pick(day: number, hour: number): void {
    setOwn({ day, hour });
    choose(stop);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col p-3.5 desk:p-7 desk:pt-6">
      <Readout>
        {DAYS[picked.day]?.name} at {FIRST_HOUR + picked.hour}:00. <span className="text-iris">{orders === MOST ? `${orders} orders, the most all week.` : `${orders} orders an hour.`}</span>
      </Readout>
      <svg viewBox="8 62 500 372" role="img" aria-label="Orders for every hour of the week, drawn as towers. Thursday at noon is the tallest." className="min-h-0 w-full flex-1 overflow-visible">
        <path
          d={`M${ORIGIN.x} ${ORIGIN.y - 14}L${ORIGIN.x + 8 * HALF + 28} ${ORIGIN.y + 4 * HALF}L${ORIGIN.x + 3 * HALF} ${ORIGIN.y + 6.5 * HALF + 14}L${ORIGIN.x - 5 * HALF - 28} ${ORIGIN.y + 2.5 * HALF}Z`}
          fill="#f0f3fb"
          stroke="#f0f3fb"
          strokeWidth="16"
          strokeLinejoin="round"
        />
        {TOWERS.map((tower) => {
          const { x, y } = ground(tower.day, tower.hour);
          const a = HALF * FOOT;
          const b = a / 2;
          const top = y - height(tower.orders, tower.day, tower.hour);
          const on = tower.day === picked.day && tower.hour === picked.hour;
          const [roof, left, right] = on ? PICKED : (SHADES[Math.min(3, Math.floor((tower.orders / MOST) * 4))] ?? SHADES[0]);
          return (
            <g key={`${tower.day}-${tower.hour}`} onPointerEnter={() => pick(tower.day, tower.hour)} onClick={() => pick(tower.day, tower.hour)} className="cursor-pointer [&_path]:transition-[fill] [&_path]:duration-300">
              <path d={`M${x - a} ${top}L${x} ${top + b}V${y + b}L${x - a} ${y}Z`} fill={left} />
              <path d={`M${x + a} ${top}L${x} ${top + b}V${y + b}L${x + a} ${y}Z`} fill={right} />
              <path d={`M${x} ${top - b}L${x + a} ${top}L${x} ${top + b}L${x - a} ${top}Z`} fill={roof} />
            </g>
          );
        })}
        <g className="pointer-events-none transition-transform duration-500 ease-spring" style={{ transform: `translate(${seat.x}px, ${seat.y - height(orders, picked.day, picked.hour)}px)` }}>
          <svg x="-29" y="-50" width="58" height="58" overflow="visible">
            <Character agent={3} />
          </svg>
        </g>
        <g aria-hidden fill="#5f636e" fontSize="15" fontWeight="500" textAnchor="middle">
          {[0, 3, 6].map((hour) => (
            <text key={hour} x={ground(5, hour).x - 8} y={ground(5, hour).y + 14}>
              {FIRST_HOUR + hour}:00
            </text>
          ))}
        </g>
      </svg>
      <div role="group" aria-label="Weekday" className="mt-2 grid grid-cols-5 gap-1.5">
        {DAYS.map((day, index) => {
          const row = ORDERS[index] ?? [];
          return (
            <button
              key={day.short}
              type="button"
              aria-pressed={picked.day === index}
              aria-label={day.name}
              onClick={() => pick(index, row.indexOf(Math.max(...row)))}
              className="min-h-11 rounded-[14px] bg-key text-[15px] font-semibold transition-colors aria-pressed:bg-ink aria-pressed:text-white"
            >
              {day.short}
            </button>
          );
        })}
      </div>
    </div>
  );
}
