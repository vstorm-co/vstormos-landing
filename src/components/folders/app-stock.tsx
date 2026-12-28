"use client";

import { Check, Plus } from "lucide-react";
import { useState } from "react";

import { Readout } from "@/components/folders/folder-parts";
import type { StageProps } from "@/components/folders/folder-stack";
import { Box, makeFloor, type Tones } from "@/components/folders/iso";
import { Character } from "@/components/shared/character";
import { useAutoplay } from "@/lib/use-autoplay";

const FLOOR = makeFloor({ x: 180, y: 132 }, 42);
const FOOT = 0.8;
const BOX_HEIGHT = 21;
const FULL = 6;
/** A pile this small needs a new order. */
const LOW = 1;

/** One row per product, one number per pile. */
const PRODUCTS: readonly { name: string; color: string; tones: Tones; tape: string; piles: readonly number[] }[] = [
  { name: "Mugs", color: "#6456e2", tones: ["#8d82f6", "#6456e2", "#5245cb"], tape: "#b9b2fb", piles: [5, 6, 4, 1, 5, 3] },
  { name: "Shirts", color: "#ff7fb2", tones: ["#ffa9cc", "#ff7fb2", "#ec659c"], tape: "#ffd3e5", piles: [4, 3, 5, 4, 1, 4] },
  { name: "Books", color: "#36c795", tones: ["#76e6c1", "#3fce9d", "#2fb285"], tape: "#bdf5e0", piles: [1, 4, 2, 3, 4, 2] },
  { name: "Games", color: "#7fa0f8", tones: ["#b4c8ff", "#8dabfa", "#7392ee"], tape: "#dde6ff", piles: [3, 2, 3, 1, 2, 3] },
];

interface Pile {
  id: string;
  product: number;
  place: number;
  boxes: number;
}

/** From the back of the room to the front, so that nearer piles cover the ones behind. */
const PILES: readonly Pile[] = PRODUCTS.flatMap((product, row) => product.piles.map((boxes, place) => ({ id: `${row}-${place}`, product: row, place, boxes }))).sort((a, b) => a.product + a.place - (b.product + b.place));

/** The round the agent makes by itself: it finds a low pile, then fills it. */
const ROUND = ["0-3", "2-0", "1-4", "3-3"] as const;

/** A stock room: every box is there, low piles are marked, and one tap fills them. */
export function StockRoom({ running }: StageProps) {
  const [step, choose] = useAutoplay({ count: ROUND.length * 2, every: 1500, running });
  const [own, setOwn] = useState<string | null>(null);
  const [ordered, setOrdered] = useState<readonly string[]>([]);

  const stop = Math.floor(step / 2);
  const filled = new Set<string>([...ordered, ...ROUND.slice(0, step % 2 === 1 ? stop + 1 : stop)]);
  const count = (pile: Pile) => (filled.has(pile.id) ? FULL : pile.boxes);
  const picked = PILES.find((pile) => pile.id === (own ?? ROUND[stop])) ?? PILES[0];
  const boxes = picked === undefined ? 0 : count(picked);
  const product = PRODUCTS[picked?.product ?? 0];

  function pick(id: string): void {
    setOwn(id);
    choose(step);
  }
  function pickProduct(row: number): void {
    const [lowest] = PILES.filter((pile) => pile.product === row).sort((a, b) => count(a) - count(b));
    if (lowest !== undefined) pick(lowest.id);
  }
  function order(): void {
    if (picked === undefined) return;
    pick(picked.id);
    setOrdered([...ordered, picked.id]);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col p-3.5 desk:p-7 desk:pt-5">
      <div className="flex min-h-11 items-center justify-between gap-3">
        <Readout>
          {product?.name}. <span className="text-iris">{boxes === FULL ? "The pile is full." : boxes === 1 ? "Only 1 box left." : `${boxes} boxes left.`}</span>
        </Readout>
        <button
          type="button"
          onClick={order}
          disabled={boxes === FULL}
          className="flex min-h-11 flex-none items-center gap-1.5 rounded-full bg-ink px-4 text-[15px] font-semibold text-white transition-[background,color,transform] duration-300 active:scale-95 disabled:bg-mint disabled:text-ink desk:px-5 desk:text-[16px]"
        >
          {boxes === FULL ? <Check aria-hidden className="size-4" strokeWidth={3} /> : <Plus aria-hidden className="size-4" strokeWidth={3} />}
          {boxes === FULL ? "Ordered" : "Order"}
        </button>
      </div>
      <svg viewBox="0 0 444 358" role="img" aria-label="A stock room with piles of mugs, shirts, books and games" className="min-h-0 w-full flex-1 overflow-visible">
        <path d={FLOOR.shape([-0.1, -0.1], [6.1, -0.1], [6.1, 4.1], [-0.1, 4.1])} fill="#eef2fb" stroke="#eef2fb" strokeWidth="14" strokeLinejoin="round" />
        {PILES.map((pile) => {
          const own = PRODUCTS[pile.product];
          const amount = count(pile);
          const x = pile.place + (1 - FOOT) / 2;
          const y = pile.product + (1 - FOOT) / 2;
          const on = pile.id === picked?.id;
          const seat = FLOOR.spot(pile.place + 0.5, pile.product + 0.5, amount * BOX_HEIGHT);
          const edge = 0.06;
          return (
            <g key={pile.id} onClick={() => pick(pile.id)} className="cursor-pointer">
              <path
                d={FLOOR.shape([pile.place + edge, pile.product + edge], [pile.place + 1 - edge, pile.product + edge], [pile.place + 1 - edge, pile.product + 1 - edge], [pile.place + edge, pile.product + 1 - edge])}
                fill={on || amount <= LOW ? "#ffc24b" : "#dfe6f6"}
                className="transition-[fill] duration-300"
              />
              {Array.from({ length: amount }, (_, level) => (
                <g key={level} className="crate" style={{ animationDelay: `${(pile.place + pile.product) * 30 + level * 65}ms` }}>
                  <Box floor={FLOOR} x={x} y={y} z={level * BOX_HEIGHT} w={FOOT} d={FOOT} h={BOX_HEIGHT - 1.5} tones={own?.tones ?? ["", "", ""]} />
                  <path d={FLOOR.shape([x + 0.31, y, (level + 1) * BOX_HEIGHT - 1.5], [x + 0.49, y, (level + 1) * BOX_HEIGHT - 1.5], [x + 0.49, y + FOOT, (level + 1) * BOX_HEIGHT - 1.5], [x + 0.31, y + FOOT, (level + 1) * BOX_HEIGHT - 1.5])} fill={own?.tape} />
                  <path d={FLOOR.shape([x + 0.31, y + FOOT, (level + 1) * BOX_HEIGHT - 1.5], [x + 0.49, y + FOOT, (level + 1) * BOX_HEIGHT - 1.5], [x + 0.49, y + FOOT, (level + 1) * BOX_HEIGHT - 8], [x + 0.31, y + FOOT, (level + 1) * BOX_HEIGHT - 8])} fill={own?.tape} />
                </g>
              ))}
              {on ? (
                <g className="pointer-events-none transition-transform duration-500 ease-spring" style={{ transform: `translate(${seat.x}px, ${seat.y}px)` }}>
                  <svg x="-30" y="-52" width="60" height="60" overflow="visible" className="pop">
                    <Character agent={2} />
                  </svg>
                </g>
              ) : null}
            </g>
          );
        })}
      </svg>
      <div role="group" aria-label="Product" className="mt-2 grid grid-cols-4 gap-1.5">
        {PRODUCTS.map((item, row) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={picked?.product === row}
            onClick={() => pickProduct(row)}
            className="flex min-h-11 items-center justify-center gap-1.5 rounded-[14px] bg-key text-[14px] font-semibold transition-colors aria-pressed:bg-ink aria-pressed:text-white max-[360px]:text-[12.5px] desk:gap-2 desk:text-[15px]"
          >
            <i aria-hidden className="size-2.5 flex-none rounded-[3px] max-desk:hidden desk:size-3" style={{ background: item.color }} />
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
