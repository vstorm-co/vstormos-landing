"use client";

import { useState } from "react";

import { Readout } from "@/components/folders/folder-parts";
import { useAutoplay } from "@/lib/use-autoplay";

/** A sample company; the parts add up to 100. */
const PARTS = [
  { name: "People", dollars: 46, color: "#8fb1ff", line: "pays your people" },
  { name: "Suppliers", dollars: 19, color: "#ff8fbd", line: "goes to suppliers" },
  { name: "Tools", dollars: 11, color: "#ffc24b", line: "pays for tools" },
  { name: "Office", dollars: 9, color: "#ff9a55", line: "keeps the office open" },
  { name: "Taxes", dollars: 7, color: "#c4adff", line: "goes to taxes" },
  { name: "Left over", dollars: 8, color: "#45d6a5", line: "is yours to keep" },
] as const;

const GAP = 4.6;
const SCALE = (100 - GAP * (PARTS.length - 1)) / 100;
/** The source block sits in the middle of the taller fan of parts. */
const SOURCE_TOP = (GAP * (PARTS.length - 1)) / 2;

const STREAMS = PARTS.map((part, index) => {
  const before = PARTS.slice(0, index).reduce((sum, item) => sum + item.dollars, 0) * SCALE;
  return { ...part, from: SOURCE_TOP + before, to: before + index * GAP, size: part.dollars * SCALE };
});

/** Every $100 a company earns, split into streams as wide as what they carry. */
export function MoneyStreams({ running }: { running: boolean }) {
  const [auto, choose] = useAutoplay({ count: STREAMS.length, every: 1500, running });
  const [own, setOwn] = useState<number | null>(null);
  const current = own ?? auto;
  const part = STREAMS[current] ?? STREAMS[0];

  function pick(index: number): void {
    setOwn(index);
    choose(index);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 p-3.5 desk:gap-6 desk:p-7 desk:pt-6">
      <Readout>
        ${part?.dollars} of every $100 <span className="text-iris">{part?.line}.</span>
      </Readout>
      <div className="grid min-h-0 flex-1 grid-cols-[58px_minmax(0,1fr)_104px] desk:grid-cols-[84px_minmax(0,1fr)_170px]">
        <div className="relative">
          <span className="figure absolute inset-x-0 grid place-items-center rounded-l-[16px] bg-ink text-[21px] text-white desk:rounded-l-[22px] desk:text-[30px]" style={{ top: `${SOURCE_TOP}%`, height: `${100 * SCALE}%` }}>
            $100
          </span>
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="size-full">
          {STREAMS.map((stream, index) => {
            const middle = { from: stream.from + stream.size / 2, to: stream.to + stream.size / 2 };
            return (
              <g key={stream.name} onPointerEnter={() => pick(index)} onClick={() => pick(index)} className="cursor-pointer transition-opacity duration-300" style={{ opacity: index === current ? 1 : 0.5 }}>
                <path d={`M0 ${stream.from}C50 ${stream.from} 50 ${stream.to} 100 ${stream.to}V${stream.to + stream.size}C50 ${stream.to + stream.size} 50 ${stream.from + stream.size} 0 ${stream.from + stream.size}Z`} fill={stream.color} />
                <path d={`M0 ${middle.from}C50 ${middle.from} 50 ${middle.to} 100 ${middle.to}`} fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="0.1 22" vectorEffect="non-scaling-stroke" className="stream-flow" />
              </g>
            );
          })}
        </svg>
        <div role="group" aria-label="Where the money goes" className="relative">
          {STREAMS.map((stream, index) => (
            <button
              key={stream.name}
              type="button"
              aria-pressed={index === current}
              onClick={() => pick(index)}
              onPointerEnter={() => pick(index)}
              className="absolute inset-x-0 flex items-center justify-between gap-2 rounded-r-[10px] pl-2.5 pr-3 text-[13.5px] font-semibold leading-none max-[360px]:text-[12px] tracking-[-0.02em] transition-[background,opacity] duration-300 desk:rounded-r-[14px] desk:pl-4 desk:pr-4 desk:text-[17px]"
              style={{ top: `${stream.to}%`, height: `${stream.size}%`, background: index === current ? stream.color : `color-mix(in srgb, ${stream.color} 50%, white)` }}
            >
              {stream.name}
              <span className="tabular-nums">${stream.dollars}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
