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
  /** Centre of the node in percent: desktop, then phone. */
  at: readonly [number, number];
  phone: readonly [number, number];
}

const STEPS: readonly Step[] = [
  { title: "A bug comes in", result: "Checkout stops on Safari", icon: { logo: "github" }, at: [19, 27], phone: [27, 18] },
  { title: "Find the cause", result: "An old cookie check", icon: { symbol: SearchCode }, at: [50, 47], phone: [73, 34] },
  { title: "Write the fix", result: "48 tests pass", icon: { symbol: FileCode2 }, at: [81, 27], phone: [27, 52] },
  { title: "Ask you", result: "You said yes", icon: { symbol: Hand }, at: [68, 80], phone: [73, 69] },
  { title: "Tell the team", result: "Posted in #product", icon: { logo: "slack" }, at: [28, 80], phone: [27, 87] },
];
const APPROVAL = 3;
const DONE = STEPS.length;

const waitAt = (step: number) => (step === APPROVAL ? 5200 : step === DONE ? 4200 : 1900);

function wire(points: readonly (readonly [number, number])[], vertical: boolean): string {
  return points
    .map(([x, y], index) => {
      const before = points[index - 1];
      if (before === undefined) return `M${x} ${y}`;
      const [px, py] = before;
      return vertical ? `C${px} ${(py + y) / 2} ${x} ${(py + y) / 2} ${x} ${y}` : `C${(px + x) / 2} ${py} ${(px + x) / 2} ${y} ${x} ${y}`;
    })
    .join("");
}

const WIRES = [
  { d: wire(STEPS.map((step) => step.at), false), className: "max-desk:hidden" },
  { d: wire(STEPS.map((step) => step.phone), true), className: "desk:hidden" },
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
          const Symbol = "symbol" in item.icon ? item.icon.symbol : null;
          return (
            <div
              key={item.title}
              className="node"
              style={{ "--x": `${item.at[0]}%`, "--y": `${item.at[1]}%`, "--px": `${item.phone[0]}%`, "--py": `${item.phone[1]}%`, background: active ? "#ffc24b" : "#fff" }}
            >
              <span className="flex items-center gap-2">
                <span className="grid size-6 flex-none place-items-center desk:size-7">
                  {Symbol ? <Symbol aria-hidden className="size-[18px] desk:size-5" /> : "logo" in item.icon ? <ServiceIcon name={item.icon.logo} className="size-[18px] desk:size-5" /> : null}
                </span>
                <b className="min-w-0 flex-1 text-[14px] leading-tight desk:text-[17px]">{item.title}</b>
                {finished ? <Check aria-hidden className="pop size-[17px] flex-none text-ok" strokeWidth={3} /> : null}
              </span>
              {active && index === APPROVAL ? (
                <button type="button" onClick={() => setStep(APPROVAL + 1)} className="approve mt-1.5 min-h-11 w-full rounded-xl bg-ink text-[15px] font-semibold text-white desk:mt-2.5">
                  Approve
                </button>
              ) : (
                <span className={`mt-1 block text-[13px] leading-tight transition-opacity desk:mt-1.5 desk:text-[15px] ${finished ? "text-muted" : "opacity-60"}`}>{finished ? item.result : active ? "Working on it" : "Next"}</span>
              )}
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
