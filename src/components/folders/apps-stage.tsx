"use client";

import { useEffect, useState } from "react";

import { Asks, FolderLayout, ScreenBar } from "@/components/folders/folder-parts";
import type { StageProps } from "@/components/folders/folder-stack";
import { AGENT_INDEXES, AGENTS, Blob, type AgentIndex } from "@/components/shared/character";
import { useAutoplay } from "@/lib/use-autoplay";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const APPS = [
  { ask: "Show me where our vans are.", title: "Van map" },
  { ask: "Let the team vote on lunch.", title: "Friday lunch" },
  { ask: "Make us a silly game.", title: "Catch the agents" },
] as const;

const VANS: readonly { agent: AgentIndex; route: string; street: string; due: string; seconds: number }[] = [
  { agent: 0, route: "M40 300V210H200V90H420V40H560", street: "Harbour", due: "10:40", seconds: 17 },
  { agent: 1, route: "M600 330H420V210H310V300H120V380", street: "Old Town", due: "11:05", seconds: 21 },
  { agent: 3, route: "M560 40V150H420V210H200V300H40", street: "Airport", due: "11:30", seconds: 25 },
];

/** Van markers follow their route with a CSS motion path, so the browser moves them and no script runs. */
function VanMap() {
  const [picked, setPicked] = useState(0);
  return (
    <div className="relative min-h-0 flex-1 overflow-hidden bg-[#e9eef5]">
      <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="City map with three vans on their routes" className="absolute inset-0 size-full">
        <path d="M-10 -10H150C170 60 90 90 120 150S40 200 -10 180Z" fill="#b9d9f4" />
        <rect x="228" y="118" width="164" height="64" rx="14" fill="#c7e8c9" />
        <rect x="448" y="238" width="150" height="72" rx="14" fill="#c7e8c9" />
        <g stroke="#fff" strokeWidth="15" fill="none">
          <path d="M-10 210H650M-10 300H650M200 -10V410M420 -10V410M310 210V410M560 -10V410M200 90H650M120 300V410M40 210V410M420 150H560" />
        </g>
        {VANS.map((van, index) => (
          <path
            key={van.street}
            d={van.route}
            fill="none"
            stroke={AGENTS[van.agent].shade}
            strokeWidth={index === picked ? 7 : 4}
            strokeDasharray={index === picked ? undefined : "2 11"}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={index === picked ? 0.9 : 0.4}
          />
        ))}
        {VANS.map((van, index) => (
          <g key={van.street} className="van" style={{ offsetPath: `path("${van.route}")`, animationDuration: `${van.seconds}s`, animationDelay: `-${index * 6 + 5}s` }}>
            <g transform={index === picked ? "scale(1.25)" : undefined} className="transition-transform">
              <rect x="-29" y="-20" width="58" height="36" rx="10" fill={AGENTS[van.agent].color} stroke="#fff" strokeWidth="4" />
              <path d="M10 -14h9q4 0 5 4l2 8H10z" fill="#fff" opacity=".85" />
              <rect x="-15" y="-9" width="5" height="12" rx="2.5" fill="#0b0f18" />
              <rect x="-4" y="-9" width="5" height="12" rx="2.5" fill="#0b0f18" />
              <circle cx="-15" cy="17" r="6" fill="#0b0f18" />
              <circle cx="15" cy="17" r="6" fill="#0b0f18" />
            </g>
          </g>
        ))}
      </svg>
      <div className="absolute inset-x-2.5 bottom-2.5 grid grid-cols-3 gap-1.5 desk:inset-x-5 desk:bottom-5 desk:gap-2.5">
        {VANS.map((van, index) => (
          <button
            key={van.street}
            type="button"
            aria-pressed={index === picked}
            onClick={() => setPicked(index)}
            className="pop min-h-[56px] rounded-2xl bg-white px-2.5 py-2 text-left leading-tight shadow-[0_8px_20px_-10px_rgb(12_14_20/0.35)] aria-pressed:bg-ink aria-pressed:text-white desk:px-4 desk:py-3"
            style={{ animationDelay: `${200 + index * 120}ms` }}
          >
            <b className="block truncate text-[14px] desk:text-[17px]">{van.street}</b>
            <span className="text-[13px] opacity-75 desk:text-[15px]">at {van.due}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

const DISHES: readonly { name: string; color: string; voters: readonly AgentIndex[] }[] = [
  { name: "Tacos", color: "#ffa767", voters: [0, 3, 4] },
  { name: "Ramen", color: "#ff9fc6", voters: [1, 2] },
  { name: "Pizza", color: "#ffc24b", voters: [2] },
];

function LunchVote() {
  const [mine, setMine] = useState<number | null>(null);
  return (
    <div className="flex min-h-0 flex-1 flex-col justify-center gap-2.5 p-3.5 desk:gap-4 desk:p-7">
      {DISHES.map((dish, index) => {
        const votes = dish.voters.length + (mine === index ? 1 : 0);
        return (
          <button
            key={dish.name}
            type="button"
            aria-pressed={mine === index}
            aria-label={`${dish.name}, ${votes} votes`}
            onClick={() => setMine(mine === index ? null : index)}
            className="pop relative flex max-h-[96px] min-h-[62px] flex-1 items-center justify-between overflow-hidden rounded-[20px] bg-tile px-4 desk:px-6"
            style={{ animationDelay: `${index * 110}ms` }}
          >
            <span aria-hidden className="absolute inset-y-0 left-0 rounded-[20px] transition-[width] duration-500 ease-spring" style={{ width: `${votes * 22}%`, background: dish.color }} />
            <b className="relative text-[21px] tracking-[-0.03em] desk:text-[27px]">{dish.name}</b>
            <span className="relative flex items-center">
              {dish.voters.map((voter) => (
                <span key={voter} className="-ml-2 rounded-full bg-white p-[3px]">
                  <Blob agent={voter} size={26} />
                </span>
              ))}
              {mine === index ? <span className="pop -ml-2 grid size-8 place-items-center rounded-full bg-ink text-[11px] font-semibold text-white">You</span> : null}
              <b className="figure ml-3 w-6 text-right text-[24px] desk:text-[30px]">{votes}</b>
            </span>
          </button>
        );
      })}
      <p className="text-center text-[14.5px] text-muted desk:text-[16px]">{mine === null ? "Tap to vote. It counts right away." : "Your vote is in."}</p>
    </div>
  );
}

const HOLES = 9;
const HIDE_MS = 1050;

/** Each hole keeps the agent it belongs to; the next one up is far enough away to be a surprise. */
function CatchGame({ running }: StageProps) {
  const reduced = useReducedMotion();
  const [up, setUp] = useState(4);
  const [score, setScore] = useState(0);
  const [caught, setCaught] = useState(false);

  useEffect(() => {
    if (!running || reduced) return;
    const timer = window.setTimeout(
      () => {
        setUp((up + 2 + Math.floor(Math.random() * 6)) % HOLES);
        setCaught(false);
      },
      caught ? 320 : HIDE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [caught, reduced, running, up]);

  function hit(hole: number): void {
    if (hole !== up || caught) return;
    setCaught(true);
    setScore(score + 1);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#173d33] p-3 desk:p-6">
      <div className="mb-1 flex items-baseline justify-between px-1 text-white">
        <span className="text-[15px] desk:text-[17px]">Tap them before they hide</span>
        <b aria-live="polite" className="figure text-[28px] desk:text-[38px]">
          {score}
        </b>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-3 gap-1.5 desk:gap-3">
        {Array.from({ length: HOLES }, (_, hole) => {
          const out = hole === up && !caught;
          return (
            <button key={hole} type="button" aria-label={`Hole ${hole + 1}`} onPointerDown={() => hit(hole)} onKeyDown={(event) => event.key === "Enter" && hit(hole)} className="relative min-h-0 touch-manipulation overflow-hidden rounded-2xl">
              <span aria-hidden className="absolute inset-x-[8%] bottom-[6%] h-[34%] rounded-[50%] bg-[#0c241e]" />
              <span aria-hidden className="absolute inset-x-0 bottom-[20%] flex justify-center transition-transform duration-200 ease-out" style={{ transform: out ? "none" : "translateY(130%)" }}>
                <Blob agent={AGENT_INDEXES[hole % 5]} size="min(52px, 15vw)" />
              </span>
              <span aria-hidden className="absolute inset-x-[8%] bottom-0 h-[23%] rounded-b-2xl rounded-t-[50%] bg-[#173d33]" />
              {hole === up && caught ? (
                <b className="pop absolute inset-x-0 top-[12%] text-center text-[24px] text-sun">+1</b>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function AppsStage({ running }: StageProps) {
  const [current, choose] = useAutoplay({ count: APPS.length, every: 6500, running });
  const app = APPS[current] ?? APPS[0];

  return (
    <FolderLayout
      title="Say it, and it’s an app."
      body="Agents build small web apps your whole company can open on a phone or a laptop. Ask for a change and the link stays the same."
      controls={<Asks label="Apps to build" asks={APPS.map((item) => item.ask)} current={current} onPick={choose} />}
    >
      {/* Playing with an app holds the autoplay, so it does not change under the visitor's finger. */}
      <div key={app.title} onPointerDown={() => choose(current)} className="flex h-full flex-col">
        <ScreenBar title={app.title}>
          <span className="flex items-center gap-2 whitespace-nowrap text-[14px] font-medium text-ok">
            <i className="size-2 rounded-full bg-ok" /> Live
          </span>
        </ScreenBar>
        {current === 0 ? <VanMap /> : current === 1 ? <LunchVote /> : <CatchGame running={running} />}
      </div>
    </FolderLayout>
  );
}
