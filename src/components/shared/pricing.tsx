"use client";

import { Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { BrandIcon } from "@/components/brand-icon";
import { Scene } from "@/components/scenes/scene";
import { useSceneLink } from "@/components/scenes/use-playing";
import { AGENT_INDEXES, Peeking } from "@/components/shared/character";
import { LinkButton, PayButton, SelfHostButton } from "@/components/shared/links";
import { cloud } from "@/content";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const INCLUDED = [
  ["Private server", "Included"],
  ["Setup and updates", "Included"],
  ["Help with your first agent", "Included"],
  ["AI models", "Your own plan or key"],
] as const;

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/** Counts towards `target` instead of jumping to it. */
function useGlide(target: number, on: boolean): number {
  const [value, setValue] = useState(target);
  const at = useRef(target);
  useEffect(() => {
    if (!on || at.current === target) return;
    let frame = 0;
    let last = performance.now();
    const step = (now: number) => {
      const next = at.current + (target - at.current) * (1 - Math.exp(-Math.min(0.05, (now - last) / 1000) * 6));
      last = now;
      at.current = Math.abs(target - next) < 0.01 ? target : next;
      setValue(at.current);
      if (at.current !== target) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [on, target]);
  return on ? value : target;
}

/** The price as people: one agent per seat, and what that makes a month. */
export function Pricing({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  const [seats, setSeats] = useState(10);
  /** Clicking the box adds a person; the slider fills or empties it. */
  const office = useSceneLink(() => ({ auto: true, onPeople: (people) => setSeats(people) }));
  const reduced = useReducedMotion();
  const shown = useGlide(seats, !reduced);
  /** While the box fills by itself the price is a picture, not news for a screen reader. */
  const [touched, setTouched] = useState(false);
  const set = (next: number) => {
    setTouched(true);
    const people = Math.max(1, Math.min(cloud.maxSeats, next));
    office.auto = false;
    office.set?.(people);
    setSeats(people);
  };
  const round = "grid size-[52px] flex-none place-items-center rounded-full bg-white/15";

  return (
    <section id="pricing" className={Heading === "h1" ? "relative pt-5 desk:pt-9" : "section"} style={{ scrollMarginTop: Heading === "h1" ? 0 : -60 }}>
      <div className="wrap">
        <Peeking agents={AGENT_INDEXES} />
        <div className="relative grid rounded-[34px] bg-ink text-white desk:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] desk:gap-[50px] desk:rounded-[48px]">
          <div className="flex flex-col px-5 pb-1.5 pt-8 desk:pb-14 desk:pl-[60px] desk:pr-0 desk:pt-[60px]">
            <Heading className="title">
              {cloud.price} a person.
              <br />
              We run the server.
            </Heading>
            <p className="mt-[18px] max-w-[470px] leading-normal text-[#cfd3df] desk:text-[19px]">Your company gets its own private AgenticOS. Ready in one working day, or the first month is free.</p>
            <Scene name="seats" crop={[300, 170, 680, 550]} link={office} className="mb-5 mt-6 max-w-[560px] rounded-[30px] bg-[#ffe9c4]" />
            <div className="flex max-w-[560px] items-center gap-3.5">
              <button type="button" className={round} onClick={() => set(seats - 1)} aria-label="One person fewer">
                <Minus aria-hidden className="size-5" strokeWidth={2.4} />
              </button>
              <input type="range" min={1} max={cloud.maxSeats} step={shown === seats ? 1 : 0.01} value={shown} aria-valuetext={`${seats}`} onChange={(event) => set(Math.round(Number(event.target.value)))} aria-label="Number of people" className="slider text-white/20" style={{ "--thumb": "#533afd" }} />
              <button type="button" className={round} onClick={() => set(seats + 1)} aria-label="One person more">
                <Plus aria-hidden className="size-5" strokeWidth={2.4} />
              </button>
            </div>
          </div>
          <div className="px-2.5 pb-2.5 pt-[18px] desk:py-7 desk:pl-0 desk:pr-7">
            <div className="flex h-full flex-col justify-between gap-5 rounded-[26px] bg-white px-5 py-6 text-ink desk:gap-6 desk:rounded-[30px] desk:p-[34px]">
              <div className="flex items-center justify-between">
                <b className="text-[19px]">AgenticOS Cloud</b>
                <b className="flex items-center gap-2 text-[16px]">
                  <BrandIcon name="stripe" className="size-6" />
                  Stripe
                </b>
              </div>
              <div aria-live={touched ? "polite" : "off"}>
                <b className="sr-only">{money.format(seats * cloud.seatPrice)}</b>
                <b aria-hidden className="figure block text-[76px] desk:text-[104px]">{money.format(shown * cloud.seatPrice)}</b>
                <span className="mt-2.5 block text-[18px]">
                  a month for{" "}
                  <b>
                    {seats} {seats === 1 ? "person" : "people"}
                  </b>
                </span>
              </div>
              <dl className="grid gap-3 border-t border-ink/10 pt-5 text-[16.5px]">
                {INCLUDED.map(([item, price]) => (
                  <div key={item} className="flex justify-between gap-4">
                    <dt>{item}</dt>
                    <dd className="text-right font-semibold">{price}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <PayButton className="w-full" />
                <p className="mt-3.5 text-balance text-center text-[15px] leading-[1.45] text-body">Pay by card. You confirm the team size at Stripe. Full refund within 14 days.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bento mt-3 desk:mt-[18px]">
          <div className="card span-6 justify-between gap-[18px] px-5 py-[22px] desk:!flex-row desk:items-center desk:px-8 desk:py-7">
            <span>
              <h3 className="heading">Run it yourself for $0</h3>
              <p className="mt-1 text-[16.5px] leading-snug text-body">All of AgenticOS, open source, on your own server.</p>
            </span>
            <SelfHostButton />
          </div>
          <div className="card span-6 justify-between gap-[18px] px-5 py-[22px] desk:!flex-row desk:items-center desk:px-8 desk:py-7">
            <span>
              <h3 className="heading">More than {cloud.maxSeats} people?</h3>
              <p className="mt-1 text-[16.5px] leading-snug text-body">We roll it out with your team.</p>
            </span>
            <LinkButton href={cloud.contact} tone="line">
              Talk to us
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
