"use client";

import { Check, Power } from "lucide-react";
import { useState } from "react";

import type { StageProps } from "@/components/folders/folder-stack";
import { Character } from "@/components/shared/character";
import { useAutoplay } from "@/lib/use-autoplay";

/** Drawn around the middle of the lower edge. Every outline has the same commands, so one can turn into another. */
const SHAPES = [
  { name: "Dome", price: 119, d: "M-104 0C-104 -72 -56 -112 -14 -112L14 -112C56 -112 104 -72 104 0C60 0 -60 0 -104 0Z" },
  { name: "Cone", price: 99, d: "M-112 0C-86 -38 -58 -76 -30 -114L30 -114C58 -76 86 -38 112 0C60 0 -60 0 -112 0Z" },
  { name: "Ball", price: 139, d: "M-70 -10C-104 -52 -76 -126 -16 -126L16 -126C76 -126 104 -52 70 -10C36 18 -36 18 -70 -10Z" },
] as const;

const COLORS = [
  { name: "Tomato", value: "#ff6b4a", extra: 0 },
  { name: "Mustard", value: "#ffb52e", extra: 0 },
  { name: "Sage", value: "#3fbf92", extra: 0 },
  { name: "Berry", value: "#ee5f9d", extra: 10 },
  { name: "Midnight", value: "#5a4be0", extra: 10 },
] as const;

/** What the page tries by itself until somebody touches the app. */
const TRIES = [
  { shape: 0, color: 0, lit: true },
  { shape: 1, color: 4, lit: true },
  { shape: 1, color: 4, lit: false },
  { shape: 2, color: 1, lit: true },
  { shape: 0, color: 2, lit: true },
] as const;

const MORPH = "transition-[d,fill] duration-500 ease-spring";

/** A shop's configurator: the customer builds a lamp, switches it on and orders it. */
export function LampBuilder({ running }: StageProps) {
  const [step, hold] = useAutoplay({ count: TRIES.length, every: 1700, running });
  const [own, setOwn] = useState<{ shape: number; color: number; lit: boolean } | null>(null);
  const [ordered, setOrdered] = useState(false);
  const lamp = own ?? TRIES[step] ?? TRIES[0];
  const shape = SHAPES[lamp.shape] ?? SHAPES[0];
  const color = COLORS[lamp.color] ?? COLORS[0];

  function change(part: Partial<{ shape: number; color: number; lit: boolean }>): void {
    setOwn({ shape: lamp.shape, color: lamp.color, lit: lamp.lit, ...part });
    setOrdered(false);
    hold(step);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="relative min-h-0 flex-1 overflow-hidden transition-colors duration-500" style={{ background: lamp.lit ? "#ffe6c4" : "#2b3157" }}>
        <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMax slice" role="img" aria-label={`A ${color.name.toLowerCase()} ${shape.name.toLowerCase()} lamp on a table, ${lamp.lit ? "switched on" : "switched off"}`} className="absolute inset-0 size-full">
          <g className="transition-opacity duration-500" style={{ opacity: lamp.lit ? 1 : 0 }}>
            <circle cx="320" cy="140" r="250" fill="#ffedd2" />
            <circle cx="320" cy="140" r="172" fill="#fff5e2" />
          </g>
          <g className="transition-opacity duration-500" style={{ opacity: lamp.lit ? 0.5 : 1 }}>
            <rect x="60" y="44" width="104" height="128" rx="14" fill={lamp.lit ? "#fff" : "#1b2042"} className="transition-[fill] duration-500" />
            <circle cx="128" cy="82" r="17" fill="#ffe9a8" />
            <path d="M112 50v116M66 108h92" stroke={lamp.lit ? "#ffe6c4" : "#2b3157"} strokeWidth="7" className="transition-[stroke] duration-500" />
          </g>
          <rect x="-200" y="304" width="1040" height="80" fill={lamp.lit ? "#b8713f" : "#4b3550"} className="transition-[fill] duration-500" />
          <path d="M232 182L150 306H490L408 182Z" fill="#fff" className="transition-opacity duration-500" style={{ opacity: lamp.lit ? 0.6 : 0 }} />
          <ellipse cx="320" cy="316" rx="180" ry="11" fill="#ffd9a0" className="transition-opacity duration-500" style={{ opacity: lamp.lit ? 0.8 : 0 }} />

          <rect x="314" y="140" width="12" height="164" rx="6" fill="#101216" />
          <path d="M264 308c0-22 22-30 56-30s56 8 56 30z" fill="#101216" />
          <circle cx="320" cy="186" r="21" fill={lamp.lit ? "#fff3c4" : "#8d93b5"} className="transition-[fill] duration-300" />
          <g transform="translate(320 188)">
            <path d={shape.d} style={{ d: `path("${shape.d}")` }} fill={color.value} className={MORPH} />
            <path d="M-54 -34C-50 -62 -36 -82 -20 -92" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="9" strokeLinecap="round" />
          </g>

          <g>
            <rect x="446" y="288" width="92" height="17" rx="4" fill="#4f3fd9" />
            <rect x="454" y="272" width="80" height="17" rx="4" fill="#ff9fc6" />
            <svg x="452" y="196" width="84" height="84" overflow="visible" className={lamp.lit ? undefined : "asleep"}>
              <g key={ordered ? "ordered" : "waiting"} className={ordered ? "hop" : undefined}>
                <Character agent={4} />
              </g>
            </svg>
            <path d="M128 262h46v26a16 16 0 0 1-16 16h-14a16 16 0 0 1-16-16z" fill="#fff" />
            <path d="M174 270h6a9 9 0 0 1 0 18h-6" fill="none" stroke="#fff" strokeWidth="6" />
          </g>
        </svg>
        <button
          type="button"
          aria-pressed={lamp.lit}
          onClick={() => change({ lit: !lamp.lit })}
          className="absolute right-3 top-3 flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-[15px] font-semibold transition-transform active:scale-95 desk:right-5 desk:top-5"
        >
          <Power aria-hidden className="size-[17px]" strokeWidth={2.6} />
          {lamp.lit ? "On" : "Off"}
        </button>
      </div>
      <div className="flex flex-none flex-wrap items-center justify-between gap-y-2.5 p-3 desk:flex-nowrap desk:gap-x-4 desk:px-5 desk:py-4">
        <div role="group" aria-label="Shape" className="flex gap-1 rounded-2xl bg-key p-1">
          {SHAPES.map((item, index) => (
            <button key={item.name} type="button" aria-label={item.name} aria-pressed={lamp.shape === index} onClick={() => change({ shape: index })} className="grid h-11 w-10 place-items-center rounded-xl transition-colors aria-pressed:bg-white max-[360px]:w-[30px] desk:max-[1300px]:w-[34px] wide:w-[52px]">
              <svg viewBox="-120 -136 240 160" aria-hidden className="w-7">
                <path d={item.d} fill="#101216" />
              </svg>
            </button>
          ))}
        </div>
        <div role="group" aria-label="Colour" className="flex">
          {COLORS.map((item, index) => (
            <button key={item.name} type="button" aria-label={item.name} aria-pressed={lamp.color === index} onClick={() => change({ color: index })} className="group grid h-11 w-[31px] place-items-center max-[360px]:w-6 desk:w-9 desk:max-[1300px]:w-[27px]">
              <span className="block size-[25px] rounded-full transition-[transform,box-shadow] duration-300 ease-spring group-aria-pressed:scale-110 group-aria-pressed:shadow-[0_0_0_3px_#fff,0_0_0_5.5px_#101216] max-[360px]:size-5 desk:min-[1300px]:size-[31px]" style={{ background: item.value }} />
            </button>
          ))}
        </div>
        <div className="flex w-full items-center justify-between gap-4 desk:w-auto">
          <b className="figure text-[29px] desk:min-[1300px]:text-[34px]">${shape.price + color.extra}</b>
          <button
            type="button"
            onClick={() => {
              change({});
              setOrdered(true);
            }}
            className={`flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full px-6 desk:max-[1300px]:px-4 text-[16px] font-semibold transition-[background,transform] duration-300 active:scale-95 ${ordered ? "bg-mint" : "bg-ink text-white"}`}
          >
            {ordered ? <Check aria-hidden className="size-[18px]" strokeWidth={2.8} /> : null}
            {ordered ? "Ordered" : "Order it"}
          </button>
        </div>
      </div>
    </div>
  );
}
