"use client";

import { useState } from "react";

import { Readout } from "@/components/folders/folder-parts";
import type { StageProps } from "@/components/folders/folder-stack";
import { Blob, Character, type AgentIndex } from "@/components/shared/character";
import { useAutoplay } from "@/lib/use-autoplay";

const HALF = 41;
const ROOM = { x: 8.1, y: 6.3 };
const ORIGIN = { x: 268, y: 92 };
const WALL = 74;
const DESK = { x: 1.75, y: 0.85, height: 25 };

/** A point in the room, in tiles along both walls and pixels above the floor, on the picture. */
function at(x: number, y: number, z = 0): string {
  return `${(ORIGIN.x + (x - y) * HALF).toFixed(1)} ${(ORIGIN.y + ((x + y) * HALF) / 2 - z).toFixed(1)}`;
}
function spot(x: number, y: number, z = 0): { x: number; y: number } {
  return { x: ORIGIN.x + (x - y) * HALF, y: ORIGIN.y + ((x + y) * HALF) / 2 - z };
}

/** Three rows of three, listed from the back of the room to the front so that nearer desks cover the ones behind. */
const DESKS = [0, 1, 2]
  .flatMap((row) => [0, 1, 2].map((column) => ({ x: 0.75 + column * 2.45, y: 1.05 + row * 1.85 })))
  .map((desk, index) => ({ ...desk, id: index }))
  .sort((a, b) => a.x + a.y - (b.x + b.y));

/** Who sits where, by desk number. */
const WEEK: readonly { short: string; name: string; people: Readonly<Record<number, AgentIndex>> }[] = [
  { short: "Mon", name: "Monday", people: { 0: 2, 1: 0, 4: 1, 5: 3, 6: 4 } },
  { short: "Tue", name: "Tuesday", people: { 2: 3, 3: 0, 7: 1 } },
  { short: "Wed", name: "Wednesday", people: { 0: 4, 2: 1, 4: 2, 8: 0 } },
  { short: "Thu", name: "Thursday", people: { 1: 3, 3: 4, 5: 0, 6: 1, 7: 2 } },
  { short: "Fri", name: "Friday", people: { 4: 0, 8: 3 } },
];

const TONES = {
  taken: ["#ffffff", "#dfe4f0", "#cbd2e3"],
  free: ["#7ce8c4", "#45cfa0", "#33b88b"],
  mine: ["#ffd67a", "#ffb52e", "#f0982a"],
} as const;

function Box({ x, y, z = 0, w, d, h, tones }: { x: number; y: number; z?: number; w: number; d: number; h: number; tones: readonly [string, string, string] }) {
  const [top, left, right] = tones;
  return (
    <>
      <path d={`M${at(x, y + d, z + h)}L${at(x + w, y + d, z + h)}L${at(x + w, y + d, z)}L${at(x, y + d, z)}Z`} fill={left} />
      <path d={`M${at(x + w, y, z + h)}L${at(x + w, y + d, z + h)}L${at(x + w, y + d, z)}L${at(x + w, y, z)}Z`} fill={right} />
      <path d={`M${at(x, y, z + h)}L${at(x + w, y, z + h)}L${at(x + w, y + d, z + h)}L${at(x, y + d, z + h)}Z`} fill={top} />
    </>
  );
}

function Plant({ x, y }: { x: number; y: number }) {
  const foot = spot(x, y);
  return (
    <g transform={`translate(${foot.x} ${foot.y})`}>
      <path d="M0-14C-30-24-32-50-24-62C-8-54-2-36 0-14ZM0-14C30-24 32-50 24-62C8-54 2-36 0-14ZM0-14C-14-38-10-64 0-76C10-64 14-38 0-14Z" fill="#2fae82" />
      <path d="M-14-20H14L10 6H-10Z" fill="#ff8a4c" />
    </g>
  );
}

function Room() {
  const pane = (from: number, to: number) => `M${at(from, 0, 22)}L${at(to, 0, 22)}L${at(to, 0, 62)}L${at(from, 0, 62)}Z`;
  const sidePane = (from: number, to: number) => `M${at(0, from, 22)}L${at(0, to, 22)}L${at(0, to, 62)}L${at(0, from, 62)}Z`;
  return (
    <>
      <path d={`M${at(0, 0)}L${at(ROOM.x, 0)}L${at(ROOM.x, ROOM.y)}L${at(0, ROOM.y)}Z`} fill="#eef2fb" stroke="#d3dbee" strokeWidth="10" strokeLinejoin="round" />
      <path d={`M${at(0, 0)}L${at(ROOM.x, 0)}L${at(ROOM.x, 0, WALL)}L${at(0, 0, WALL)}Z`} fill="#c9d8ff" />
      <path d={`M${at(0, 0)}L${at(0, ROOM.y)}L${at(0, ROOM.y, WALL)}L${at(0, 0, WALL)}Z`} fill="#afc4fb" />
      <path d={[pane(0.6, 2.2), pane(2.9, 4.5), pane(5.2, 6.8)].join("")} fill="#fff" />
      <path d={[sidePane(0.9, 2.6), sidePane(3.5, 5.2)].join("")} fill="#e6eeff" />
    </>
  );
}

/** Booking a desk: the office as people will find it that day, with the free desks in green. */
export function DeskPlan({ running }: StageProps) {
  const [day, choose] = useAutoplay({ count: WEEK.length, every: 2300, running, start: 3 });
  const [mine, setMine] = useState<{ day: number; desk: number } | null>(null);
  const [touched, setTouched] = useState<number | null>(null);
  const shown = touched ?? day;
  const today = WEEK[shown] ?? WEEK[0];
  const booked = mine?.day === shown ? mine.desk : null;
  const free = DESKS.length - Object.keys(today?.people ?? {}).length - (booked === null ? 0 : 1);

  function pickDay(index: number): void {
    setTouched(index);
    choose(index);
  }
  function book(desk: number): void {
    pickDay(shown);
    setMine(booked === desk ? null : { day: shown, desk });
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col p-3.5 desk:p-7 desk:pt-6">
      <Readout>
        {today?.name}. <span className="text-iris">{booked === null ? `${free} desks are free. Tap one.` : "This desk is yours."}</span>
      </Readout>
      <svg viewBox="4 10 598 390" role="group" aria-label="Office plan" className="min-h-0 w-full flex-1">
        <Room />
        <Plant x={0.55} y={0.6} />
        {DESKS.map((desk) => {
          const person = today?.people[desk.id];
          const own = booked === desk.id;
          const open = person === undefined && !own;
          const seat = spot(desk.x + 0.72, desk.y - 0.1, 14);
          const top = spot(desk.x + DESK.x / 2, desk.y + DESK.y / 2, DESK.height);
          return (
            <g
              key={desk.id}
              {...(person === undefined
                ? {
                    role: "button",
                    tabIndex: 0,
                    "aria-pressed": own,
                    "aria-label": `Desk ${desk.id + 1}`,
                    onClick: () => book(desk.id),
                    onKeyDown: (event: React.KeyboardEvent) => {
                      if (event.key !== "Enter" && event.key !== " ") return;
                      event.preventDefault();
                      book(desk.id);
                    },
                  }
                : {})}
              className={person === undefined ? "group cursor-pointer outline-none [&:focus-visible>path]:stroke-ink [&:focus-visible>path]:stroke-[3px]" : undefined}
            >
              {open ? null : (
                <g key={`${shown}-${own}`} className="sit">
                  <svg x={seat.x - 31} y={seat.y - 57} width="62" height="62" overflow="visible">
                    {person === undefined ? <Blob color="#ffc24b" size={62} /> : <Character agent={person} />}
                  </svg>
                </g>
              )}
              <Box x={desk.x} y={desk.y} w={DESK.x} d={DESK.y} h={DESK.height} tones={own ? TONES.mine : open ? TONES.free : TONES.taken} />
              {open ? (
                <path d={`M${top.x - 9} ${top.y}h18M${top.x} ${top.y - 9}v18`} stroke="#0b3d2e" strokeWidth="4.5" strokeLinecap="round" className="origin-center transition-transform duration-300 ease-spring [transform-box:fill-box] group-hover:scale-150" />
              ) : (
                <Box x={desk.x + 0.75} y={desk.y + 0.42} z={DESK.height} w={0.6} d={0.08} h={11} tones={["#4a5168", "#23283a", "#181c2a"]} />
              )}
            </g>
          );
        })}
        <Plant x={7.75} y={0.75} />
      </svg>
      <div role="group" aria-label="Weekday" className="mt-2 grid grid-cols-5 gap-1.5">
        {WEEK.map((item, index) => (
          <button key={item.short} type="button" aria-label={item.name} aria-pressed={index === shown} onClick={() => pickDay(index)} className="min-h-11 rounded-[14px] bg-key text-[15px] font-semibold transition-colors aria-pressed:bg-ink aria-pressed:text-white">
            {item.short}
          </button>
        ))}
      </div>
    </div>
  );
}
