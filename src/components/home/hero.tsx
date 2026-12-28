"use client";

import { useEffect, useRef, useState } from "react";

import { ServiceIcon, type LogoName } from "@/components/brand-icon";
import { HeroChat, type Decision } from "@/components/home/hero-chat";
import { HERO_JOBS } from "@/components/home/hero-jobs";
import { AGENT_INDEXES, AGENTS, Character, type AgentIndex } from "@/components/shared/character";
import { PriceButton, SelfHostButton } from "@/components/shared/links";
import { Actions } from "@/components/shared/section";
import { cloud } from "@/content";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useVisible } from "@/lib/use-visible";

const STEP_MS = 460;
const READ_MS = 7000;
const LAST_STEP = 3;

/** Tools floating beside the headline on a desktop: position in percent and pixels, size, tilt. */
const TOOLS: readonly { name: LogoName; left: number; top: number; size: number; tilt: number }[] = [
  { name: "gmail", left: 3, top: 60, size: 64, tilt: -8 },
  { name: "slack", left: 9.5, top: 246, size: 72, tilt: 7 },
  { name: "gsheets", left: 2.5, top: 370, size: 58, tilt: 5 },
  { name: "notion", left: 7.5, top: 475, size: 60, tilt: -6 },
  { name: "stripe", left: 91.5, top: 52, size: 68, tilt: 8 },
  { name: "gdrive", left: 85, top: 252, size: 66, tilt: -7 },
  { name: "gcalendar", left: 93, top: 364, size: 64, tilt: -5 },
  { name: "github", left: 85.5, top: 460, size: 58, tilt: 6 },
];

const PLANS: readonly { logo: LogoName; name: string }[] = [
  { logo: "claude", name: "Claude" },
  { logo: "openai", name: "ChatGPT" },
  { logo: "gemini", name: "Gemini" },
];

const seatWidth = "w-[16.2%] desk:w-[136px]";

function FloatingTools({ used, color }: { used: ReadonlySet<LogoName>; color: string }) {
  return (
    <div aria-hidden className="absolute inset-0 hidden desk:block">
      {TOOLS.map((tool, index) => (
        <div key={tool.name} className="bob absolute" style={{ left: `${tool.left}%`, top: tool.top, animationDelay: `-${index * 0.9}s`, animationDuration: "6.5s" }}>
          <div
            className="grid place-items-center rounded-[27%] bg-white transition-[transform,box-shadow] duration-500 ease-spring"
            style={{
              width: tool.size,
              height: tool.size,
              fontSize: tool.size * 0.52,
              transform: `rotate(${tool.tilt}deg) scale(${used.has(tool.name) ? 1.2 : 1})`,
              boxShadow: `0 0 0 ${used.has(tool.name) ? 5 : 0}px ${color}, 0 14px 30px -10px rgb(16 18 30 / 0.25)`,
            }}
          >
            <ServiceIcon name={tool.name} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** The five agents holding the top edge of the window, and an empty seat for the visitor's own. */
function AgentRow({ active, onPick }: { active: AgentIndex; onPick: (agent: AgentIndex) => void }) {
  return (
    <div className="relative mb-[-5.8%] flex justify-between desk:mb-[-34px] desk:justify-center desk:gap-[26px]">
      {AGENT_INDEXES.map((agent) => (
        <button
          key={agent}
          type="button"
          onClick={() => onPick(agent)}
          aria-pressed={agent === active}
          aria-label={`${AGENTS[agent].name}: ${HERO_JOBS[agent]?.kind}`}
          className={`relative block transition-transform duration-500 ease-spring ${seatWidth} ${agent === active ? "-translate-y-[30%] desk:-translate-y-[12%]" : "-translate-y-[11%] desk:translate-y-[5%]"}`}
        >
          <Character agent={agent} />
          {agent === active ? (
            <span
              className={`enter absolute bottom-[calc(100%+8px)] whitespace-nowrap rounded-2xl bg-ink px-3.5 py-2 text-[14px] font-semibold text-white desk:bottom-[calc(100%+10px)] desk:text-[16px] ${
                agent < 2 ? "max-desk:left-0" : agent > 2 ? "max-desk:right-0" : "max-desk:left-1/2 max-desk:-translate-x-1/2"
              } desk:left-1/2 desk:-translate-x-1/2`}
              style={{ animationName: "none" }}
            >
              {HERO_JOBS[agent]?.say}
            </span>
          ) : null}
        </button>
      ))}
      <a href="#pricing" aria-label="Get your own agents" className={`relative block -translate-y-[20%] transition-transform duration-500 ease-spring hover:-translate-y-[26%] desk:-translate-y-[13%] desk:hover:-translate-y-[20%] ${seatWidth}`}>
        <svg viewBox="8 -2 86 88" aria-hidden className="block w-full overflow-visible">
          <path
            d="M84.91 51.44C84.91 71.47 72.07 83.63 50.89 83.63C29.72 83.63 16.87 71.47 16.87 51.44C16.87 31.41 29.72 19.26 50.89 19.26C72.07 19.26 84.91 31.41 84.91 51.44Z"
            fill="#fff"
            stroke="#6b7080"
            strokeWidth="2"
            strokeDasharray="5 4.5"
          />
          <path d="M51 35v22M40 46h22" stroke="#101216" strokeWidth="4.2" strokeLinecap="round" />
        </svg>
      </a>
    </div>
  );
}

function Hands() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-[7px] flex justify-between desk:-top-[11px] desk:justify-center desk:gap-[26px]">
      {AGENTS.map((agent) => (
        <span key={agent.name} className={`flex justify-between px-1.5 desk:px-5 ${seatWidth}`}>
          {["left", "right"].map((side) => (
            <i key={side} className="h-3 w-[15px] rounded-full desk:h-[19px] desk:w-[25px]" style={{ background: agent.color, boxShadow: `inset 0 -3px 5px ${agent.shade}66` }} />
          ))}
        </span>
      ))}
      <span className={seatWidth} />
    </div>
  );
}

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const visible = useVisible(stage, "0px");
  const reduced = useReducedMotion();
  const [active, setActive] = useState<AgentIndex>(0);
  /** 0 to 3 while the agent works, 4 once it has answered. */
  const [progress, setProgress] = useState(LAST_STEP + 1);
  const [decision, setDecision] = useState<Decision>("waiting");
  const [auto, setAuto] = useState(true);

  const ready = progress > LAST_STEP;
  const agent = AGENTS[active];
  const job = HERO_JOBS[active];

  useEffect(() => {
    if (reduced) return;
    if (!ready) {
      const timer = window.setTimeout(() => setProgress(progress + 1), STEP_MS);
      return () => window.clearTimeout(timer);
    }
    if (!auto || !visible) return;
    const timer = window.setTimeout(() => {
      setActive(((active + 1) % AGENTS.length) as AgentIndex);
      setDecision("waiting");
      setProgress(0);
    }, READ_MS);
    return () => window.clearTimeout(timer);
  }, [active, auto, progress, ready, reduced, visible]);

  function pick(next: AgentIndex): void {
    setAuto(false);
    setActive(next);
    setDecision("waiting");
    setProgress(reduced ? LAST_STEP + 1 : 0);
  }

  function decide(next: Decision): void {
    setAuto(false);
    setDecision(next);
  }

  if (job === undefined) throw new Error(`No hero job for agent ${active}`);
  const used = new Set(job.steps.flatMap((step) => ("logo" in step.icon ? [step.icon.logo] : [])));

  return (
    <section className="relative overflow-hidden">
      <FloatingTools used={used} color={agent.color} />
      <div className="relative flex flex-col items-center gap-[18px] px-[18px] pt-9 text-center desk:gap-6 desk:px-8 desk:pt-14">
        <h1 className="text-[min(62px,15.8vw)] font-semibold leading-[0.98] tracking-[-0.055em] desk:whitespace-nowrap desk:text-[min(124px,8.6vw)]">
          Put an agent <br className="desk:hidden" />
          on{" "}
          <span className="inline-flex items-center gap-[0.2em] rounded-[0.36em] pb-[0.07em] pl-[0.26em] pr-[0.3em] align-baseline transition-colors duration-300" style={{ background: agent.color }}>
            <svg viewBox="0 0 30 30" aria-hidden className="h-[0.62em] w-[0.5em] flex-none">
              <g className="eye" fill="#0b0f18">
                <rect x="3" y="3" width="8" height="24" rx="4" />
                <rect x="19" y="3" width="8" height="24" rx="4" />
              </g>
            </svg>
            it
          </span>
        </h1>
        <p className="max-w-[690px] text-[17px] leading-[1.55] text-body desk:text-[20px]">
          It does the work in your own files and tools, and builds what you need: apps, tables, workflows and routines. It asks before it acts. It runs on the plan you already pay for:{" "}
          {PLANS.map((plan, index) => (
            <span key={plan.name}>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap align-bottom font-semibold text-ink">
                <ServiceIcon name={plan.logo} className="size-[17px]" />
                {plan.name}
              </span>
              {index === 0 ? ", " : index === 1 ? " or " : "."}
            </span>
          ))}
        </p>
        <Actions>
          <PriceButton />
          <SelfHostButton />
        </Actions>
        <p className="text-balance text-[15px] leading-normal text-body">
          <b className="text-ink">{cloud.price} per person a month.</b> Ready in one working day, or the first month is free. Full refund within 14 days.
        </p>
      </div>
      <div ref={stage} className="mx-auto mt-[76px] w-[calc(100%-20px)] max-w-[1200px] pb-7 desk:mt-[92px] desk:w-[calc(100%-100px)] desk:pb-[84px]">
        <div className="relative">
          <div
            aria-hidden
            className="absolute inset-x-[-20%] -top-[70px] bottom-[-60px] transition-colors duration-500 desk:inset-x-[-6%] desk:-top-[110px]"
            style={{
              color: agent.color,
              backgroundImage: "radial-gradient(currentcolor 38%, transparent 42%)",
              backgroundSize: "9px 9px",
              maskImage: "radial-gradient(closest-side, #000 62%, transparent)",
            }}
          />
          <AgentRow active={active} onPick={pick} />
          <div className="relative">
            <HeroChat job={job} agentName={agent.name} color={agent.color} steps={Math.min(progress, LAST_STEP)} ready={ready} decision={decision} onDecide={decide} />
            <Hands />
          </div>
        </div>
      </div>
    </section>
  );
}
