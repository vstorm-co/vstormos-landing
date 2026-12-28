"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";

import { Readout } from "@/components/folders/folder-parts";
import type { StageProps } from "@/components/folders/folder-stack";
import { Box, makeFloor, type Tones } from "@/components/folders/iso";
import { Character } from "@/components/shared/character";
import { useAutoplay } from "@/lib/use-autoplay";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const HALF = 33;
const SIDE = 8;
const FLOOR = makeFloor({ x: 270, y: 92 }, HALF);

const BLUE: Tones = ["#c9d9ff", "#a5bdf7", "#8ca8ec"];
const SKY: Tones = ["#e3ecff", "#c6d6fb", "#aec3f3"];
const VIOLET: Tones = ["#8377f3", "#6456e2", "#5245cb"];
const PINK: Tones = ["#ffb7d4", "#ff8fbd", "#ee76a8"];
const PICKED: Tones = ["#ffd67a", "#ffb52e", "#f0982a"];

interface House {
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  tones: Tones;
}

/** Tall houses stand at the back and low ones in front, so the road can always be seen. */
const HOUSES: readonly House[] = [
  { x: 0.15, y: 0.15, w: 0.8, d: 0.8, h: 74, tones: BLUE },
  { x: 1.1, y: 0.2, w: 0.7, d: 0.7, h: 48, tones: SKY },
  { x: 0.2, y: 1.1, w: 0.7, d: 0.7, h: 40, tones: PINK },
  { x: 6.2, y: 0.2, w: 0.7, d: 0.7, h: 58, tones: VIOLET },
  { x: 7.1, y: 0.2, w: 0.7, d: 0.7, h: 34, tones: SKY },
  { x: 0.2, y: 6.2, w: 0.7, d: 0.7, h: 52, tones: SKY },
  { x: 0.2, y: 7.1, w: 0.7, d: 0.7, h: 30, tones: VIOLET },
  { x: 7.1, y: 7.1, w: 0.7, d: 0.7, h: 24, tones: BLUE },
  { x: 7.1, y: 5.05, w: 0.6, d: 0.6, h: 20, tones: PINK },
];

/** Where the vans deliver, with the place on their round in front of the door. */
const STOPS: readonly (House & { name: string; at: number })[] = [
  { name: "Bakery", at: 1.5, x: 3.35, y: 0.55, w: 1.3, d: 0.9, h: 46, tones: SKY },
  { name: "School", at: 4.5, x: 7, y: 3.3, w: 0.8, d: 1.3, h: 26, tones: BLUE },
  { name: "Harbour", at: 7.5, x: 3.3, y: 7, w: 1.4, d: 0.8, h: 24, tones: SKY },
  { name: "Station", at: 10.5, x: 0.5, y: 3.3, w: 0.9, d: 1.4, h: 44, tones: BLUE },
];

const TREES = [
  [1.55, 1.5],
  [3.3, 3.35],
  [4.75, 3.3],
  [3.3, 4.75],
  [6.4, 1.5],
  [7.4, 1.4],
  [1.5, 6.5],
  [1.5, 7.4],
  [6.5, 6.5],
  [7.3, 6.45],
  [5, 7.6],
] as const;

/** The round: once along each side of the middle block. */
const LEG = 3;
const ROUND = LEG * 4;
const VANS = [0, 1, 2].map((index) => ({ start: index * (ROUND / 3) + 0.4, tones: [PINK, ["#8ff0cf", "#45cfa0", "#33b88b"] as Tones, ["#ffc79a", "#ff9a55", "#ea8340"] as Tones][index] ?? PINK }));
const TILES_A_SECOND = 0.62;
const MINUTES_A_TILE = 1.6;

function onRound(at: number): { x: number; y: number; leg: number } {
  const place = ((at % ROUND) + ROUND) % ROUND;
  const leg = Math.floor(place / LEG);
  const along = place - leg * LEG;
  if (leg === 0) return { x: 2.5 + along, y: 2.5, leg };
  if (leg === 1) return { x: 5.5, y: 2.5 + along, leg };
  if (leg === 2) return { x: 5.5 - along, y: 5.5, leg };
  return { x: 2.5, y: 5.5 - along, leg };
}

/** Rows of windows on the two walls that can be seen. */
function Windows({ house }: { house: House }) {
  const rows = Math.floor((house.h - 6) / 14);
  const panes = (length: number) => Math.max(2, Math.round(length / 0.35));
  const glass: string[] = [];
  for (let row = 0; row < rows; row += 1) {
    const top = house.h - 6 - row * 14;
    for (const [side, length] of [["left", house.w], ["right", house.d]] as const) {
      const count = panes(length);
      for (let pane = 0; pane < count; pane += 1) {
        const from = ((pane + 0.27) / count) * length;
        const to = ((pane + 0.73) / count) * length;
        glass.push(
          side === "left"
            ? FLOOR.shape([house.x + from, house.y + house.d, top], [house.x + to, house.y + house.d, top], [house.x + to, house.y + house.d, top - 7], [house.x + from, house.y + house.d, top - 7])
            : FLOOR.shape([house.x + house.w, house.y + from, top], [house.x + house.w, house.y + to, top], [house.x + house.w, house.y + to, top - 7], [house.x + house.w, house.y + from, top - 7]),
        );
      }
    }
  }
  return <path d={glass.join("")} fill="#fff" opacity=".62" />;
}

function Tree({ x, y }: { x: number; y: number }) {
  const foot = FLOOR.spot(x, y);
  return (
    <g transform={`translate(${foot.x} ${foot.y})`}>
      <ellipse rx="10" ry="5" fill="#8fd9ba" />
      <path d="M-2 0h4v-9h-4z" fill="#8a5a3c" />
      <circle cy="-17" r="11" fill="#36c795" />
      <circle cx="-3.5" cy="-20.5" r="5" fill="#76e6c1" />
    </g>
  );
}

function Van({ at, tones }: { at: number; tones: Tones }) {
  const { x, y, leg } = onRound(at);
  const lengthwise = leg % 2 === 0;
  const [w, d] = lengthwise ? [0.86, 0.46] : [0.46, 0.86];
  const [left, back] = [x - w / 2, y - d / 2];
  const side = (from: number, to: number, low: number, high: number) =>
    lengthwise
      ? FLOOR.shape([left + from * w, back + d, high], [left + to * w, back + d, high], [left + to * w, back + d, low], [left + from * w, back + d, low])
      : FLOOR.shape([left + w, back + from * d, high], [left + w, back + to * d, high], [left + w, back + to * d, low], [left + w, back + from * d, low]);
  const wheel = (share: number) => (lengthwise ? FLOOR.spot(left + share * w, back + d, 3) : FLOOR.spot(left + w, back + share * d, 3));
  // Only two of the four directions show the van's face.
  const face = leg === 0 ? FLOOR.shape([left + w, back + 0.05, 20], [left + w, back + d - 0.05, 20], [left + w, back + d - 0.05, 12], [left + w, back + 0.05, 12]) : leg === 1 ? FLOOR.shape([left + 0.05, back + d, 20], [left + w - 0.05, back + d, 20], [left + w - 0.05, back + d, 12], [left + 0.05, back + d, 12]) : null;
  return (
    <>
      <Box floor={FLOOR} x={left} y={back} z={3} w={w} d={d} h={20} tones={tones} />
      <path d={side(0.24, 0.34, 10, 19) + side(0.5, 0.6, 10, 19)} fill="#0b0f18" />
      {face === null ? null : <path d={face} fill="#eaf1ff" />}
      {[0.22, 0.78].map((share) => (
        <circle key={share} cx={wheel(share).x} cy={wheel(share).y} r="4.4" fill="#0b0f18" />
      ))}
    </>
  );
}

/** Seconds since the start, counted only while the town is on screen. */
function useClock(running: boolean): number {
  const reduced = useReducedMotion();
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!running || reduced) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const passed = Math.min(0.05, (now - last) / 1000);
      last = now;
      setSeconds((current) => current + passed);
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [reduced, running]);
  return seconds;
}

function Ground() {
  const road = (from: number) => [
    FLOOR.shape([from, 0], [from + 1, 0], [from + 1, SIDE], [from, SIDE]),
    FLOOR.shape([0, from], [SIDE, from], [SIDE, from + 1], [0, from + 1]),
  ];
  const line = (from: number) => {
    const [a, b, c, d] = [FLOOR.spot(from, 0.1), FLOOR.spot(from, SIDE - 0.1), FLOOR.spot(0.1, from), FLOOR.spot(SIDE - 0.1, from)];
    return `M${a.x} ${a.y}L${b.x} ${b.y}M${c.x} ${c.y}L${d.x} ${d.y}`;
  };
  const pond = FLOOR.spot(4.1, 4.1);
  return (
    <>
      <path d={FLOOR.shape([0, 0], [SIDE, 0], [SIDE, SIDE], [0, SIDE])} fill="#d5f3e6" stroke="#d5f3e6" strokeWidth="14" strokeLinejoin="round" />
      <path d={[...road(2), ...road(5)].join("")} fill="#e2e7f2" />
      <path d={line(2.5) + line(5.5)} fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="8 9" />
      <ellipse cx={pond.x} cy={pond.y} rx="34" ry="17" fill="#8fc4ff" />
      <ellipse cx={pond.x - 6} cy={pond.y - 3} rx="16" ry="6" fill="#b9dcff" />
    </>
  );
}

/** Deliveries on a small town: pick a stop and the nearest van's way there lights up. */
export function DeliveryTown({ running }: StageProps) {
  const seconds = useClock(running);
  const [stop, choose] = useAutoplay({ count: STOPS.length, every: 3400, running });
  const target = STOPS[stop] ?? STOPS[0];

  const vans = VANS.map((van) => ({ ...van, at: van.start + seconds * TILES_A_SECOND }));
  const goal = target?.at ?? 0;
  const [nearest = 0] = vans.map((van) => (((goal - van.at) % ROUND) + ROUND) % ROUND).sort((a, b) => a - b);
  const minutes = Math.ceil(nearest * MINUTES_A_TILE);
  const corners = [0, 1, 2, 3, 4, 5].map((corner) => corner * LEG).flatMap((corner) => [corner, corner - ROUND]);
  const way = [goal - nearest, ...corners.filter((corner) => corner > goal - nearest && corner < goal).sort((a, b) => a - b), goal].map((at) => {
    const { x, y } = onRound(at);
    const point = FLOOR.spot(x, y);
    return `${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
  });

  // The town stands still, so its drawing is kept and only the vans are drawn again.
  const scenery = useMemo<readonly { depth: number; node: ReactNode }[]>(
    () => [
      ...HOUSES.map((house) => ({
        depth: house.x + house.y + (house.w + house.d) / 2,
        node: (
          <g key={`house-${house.x}-${house.y}`}>
            <Box floor={FLOOR} {...house} />
            <Windows house={house} />
          </g>
        ),
      })),
      ...TREES.map(([x, y]) => ({ depth: x + y, node: <Tree key={`tree-${x}-${y}`} x={x} y={y} /> })),
      ...STOPS.map((house, index) => {
        const roof = FLOOR.spot(house.x + house.w / 2, house.y + house.d / 2, house.h);
        return {
          depth: house.x + house.y + (house.w + house.d) / 2,
          node: (
            <g key={house.name} onClick={() => choose(index)} className="cursor-pointer [&_path]:transition-[fill] [&_path]:duration-300">
              <Box floor={FLOOR} {...house} tones={index === stop ? PICKED : house.tones} />
              <Windows house={house} />
              {index === stop ? (
                <svg x={roof.x - 30} y={roof.y - 50} width="60" height="60" overflow="visible" className="pop">
                  <Character agent={0} />
                </svg>
              ) : null}
            </g>
          ),
        };
      }),
    ],
    // `choose` only sets state, so an older one does the same.
    [stop],
  );
  const drawn = [
    ...scenery,
    ...vans.map((van, index) => {
      const { x, y } = onRound(van.at);
      return { depth: x + y, node: <Van key={`van-${index}`} at={van.at} tones={van.tones} /> };
    }),
  ].sort((a, b) => a.depth - b.depth);

  return (
    <div className="flex min-h-0 flex-1 flex-col p-3.5 desk:p-7 desk:pt-6">
      <Readout>
        {target?.name}. <span className="text-iris">{nearest < 0.45 ? "The van is here." : `Next van in ${minutes} min.`}</span>
      </Readout>
      <svg viewBox="0 8 540 360" role="img" aria-label="A small town with three delivery vans on their round" className="min-h-0 w-full flex-1 overflow-visible">
        <Ground />
        <path d={`M${way.join("L")}`} fill="none" stroke="#6456e2" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        {drawn.map((item) => item.node)}
      </svg>
      <div role="group" aria-label="Stop" className="mt-2 grid grid-cols-4 gap-1.5">
        {STOPS.map((item, index) => (
          <button key={item.name} type="button" aria-pressed={index === stop} onClick={() => choose(index)} className="min-h-11 rounded-[14px] bg-key text-[14px] font-semibold tracking-[-0.02em] transition-colors aria-pressed:bg-ink aria-pressed:text-white max-[360px]:text-[12.5px] desk:text-[15px]">
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
