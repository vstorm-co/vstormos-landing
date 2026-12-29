"use client";

import { Check, FileCode2, Hand, SearchCode, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { ServiceIcon, type LogoName } from "@/components/brand-icon";
import { FolderLayout, ScreenBar } from "@/components/folders/folder-parts";
import type { StageProps } from "@/components/folders/folder-stack";
import { Character } from "@/components/shared/character";
import { useReducedMotion } from "@/lib/use-reduced-motion";

interface Step {
  title: string;
  result: string;
  icon: { logo: LogoName } | { symbol: LucideIcon };
  /** Fill of the round icon. */
  tint: string;
  /** Centre of the node in percent: desktop, then phone. */
  at: readonly [number, number];
  phone: readonly [number, number];
}

const STEPS: readonly Step[] = [
  { title: "A bug comes in", result: "Checkout stops on Safari", icon: { logo: "github" }, tint: "#e6e8ee", at: [19, 27], phone: [27, 18] },
  { title: "Find the cause", result: "An old cookie check", icon: { symbol: SearchCode }, tint: "#bbd1ff", at: [50, 47], phone: [73, 34] },
  { title: "Write the fix", result: "48 tests pass", icon: { symbol: FileCode2 }, tint: "#ffde93", at: [80, 27], phone: [27, 52] },
  { title: "Ask you", result: "You said yes", icon: { symbol: Hand }, tint: "#ffc4b0", at: [68, 80], phone: [73, 69] },
  { title: "Tell the team", result: "Posted in #product", icon: { logo: "slack" }, tint: "#c4f2e0", at: [28, 80], phone: [27, 87] },
];
const APPROVAL = 3;
const DONE = STEPS.length;

const waitAt = (step: number) => (step === APPROVAL ? 5200 : step === DONE ? 4200 : 1900);

/** Curves through the node centres in `STEPS`, in percent of the board. */
const WIRES = [
  { d: "M19 27C19 54 34 52 50 47C67 42 62 20 81 27C104 36 100 80 68 80C56 98 40 98 28 80", className: "max-desk:hidden" },
  { d: "M27 18C62 14 73 20 73 34C73 48 27 38 27 52C27 66 73 55 73 69C73 83 62 91 27 87", className: "desk:hidden" },
];

export function WorkflowsStage({ running }: StageProps) {
  const reduced = useReducedMotion();
  /** The step being worked on; `DONE` once all have finished. */
  const [step, setStep] = useState(DONE);

  useEffect(() => {
    if (!running || reduced) return;
    const timer = window.setTimeout(() => setStep(step === DONE ? 0 : step + 1), waitAt(step));
    return () => window.clearTimeout(timer);
  }, [reduced, running, step]);

  const here = STEPS[Math.min(step, DONE - 1)] ?? STEPS[0];

  return (
    <FolderLayout
      title="It runs by itself. You keep the last word."
      body="Describe the steps, or draw them. Agents do the thinking, your tools do the rest, and anything that matters waits for a person."
      controls={
        <button type="button" onClick={() => setStep(0)} className="btn btn-ink btn-sm self-start !px-5 desk:!min-h-[54px] desk:!rounded-[27px] desk:!px-7 desk:!text-[17px]">
          Send in a bug
        </button>
      }
    >
      <ScreenBar title="Fix a bug">
        <span role="status" className="whitespace-nowrap text-[14px] font-medium text-muted">
          {step === DONE ? "Finished" : step === APPROVAL ? "Waiting for you" : "Running"}
        </span>
      </ScreenBar>
      <div className="relative min-h-0 flex-1 bg-[radial-gradient(rgb(12_14_20/0.13)_1.1px,transparent_1.3px)] bg-[length:18px_18px]">
        {WIRES.map((item) => (
          <svg key={item.className} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className={`absolute inset-0 size-full ${item.className}`}>
            <path d={item.d} fill="none" stroke="#c9cdd6" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            {step < DONE ? <path d={item.d} className="wire-flow" fill="none" stroke="#a86400" strokeWidth="3" strokeDasharray="3 13" strokeLinecap="round" vectorEffect="non-scaling-stroke" /> : null}
          </svg>
        ))}
        {STEPS.map((item, index) => {
          const finished = index < step;
          const active = index === step;
          const waiting = active && index === APPROVAL;
          const Symbol = "symbol" in item.icon ? item.icon.symbol : null;
          return (
            <div
              key={item.title}
              className="node"
              style={{ "--x": `${item.at[0]}%`, "--y": `${item.at[1]}%`, "--px": `${item.phone[0]}%`, "--py": `${item.phone[1]}%`, background: active ? "#ffc24b" : "#fff" }}
            >
              <span className="flex items-center gap-2 desk:gap-2.5">
                <span className="relative grid size-9 flex-none place-items-center rounded-full desk:size-11" style={{ background: active ? "#fff" : item.tint }}>
                  {Symbol ? <Symbol aria-hidden className="size-[18px] desk:size-5" /> : "logo" in item.icon ? <ServiceIcon name={item.icon.logo} className="size-[18px] desk:size-5" /> : null}
                  {finished ? (
                    <span className="pop absolute -bottom-0.5 -right-0.5 grid size-[17px] place-items-center rounded-full bg-ok text-white ring-2 ring-white">
                      <Check aria-hidden className="size-2.5" strokeWidth={4} />
                    </span>
                  ) : null}
                </span>
                <span className="min-w-0 flex-1">
                  <b className="block text-[14px] leading-tight desk:text-[15.5px]">{item.title}</b>
                  {waiting ? null : (
                    <span className={`mt-0.5 block text-[12.5px] leading-tight transition-opacity desk:text-[13.5px] ${finished ? "text-muted" : "opacity-60"}`}>{finished ? item.result : active ? "Working on it" : "Next"}</span>
                  )}
                </span>
              </span>
              {waiting ? (
                <button type="button" onClick={() => setStep(APPROVAL + 1)} className="approve mt-1.5 min-h-11 w-full rounded-full bg-ink text-[15px] font-semibold text-white desk:mt-2">
                  Approve
                </button>
              ) : null}
            </div>
          );
        })}
        <span aria-hidden className="node-agent" style={{ "--x": `${here?.at[0]}%`, "--y": `${here?.at[1]}%`, "--px": `${here?.phone[0]}%`, "--py": `${here?.phone[1]}%` }}>
          <span key={step} className="hop block">
            <Character agent={2} />
          </span>
        </span>
      </div>
    </FolderLayout>
  );
}
