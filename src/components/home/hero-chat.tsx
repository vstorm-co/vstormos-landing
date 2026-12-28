import { AppWindow, ArrowDown, ArrowUp, CalendarClock, ChartSpline, Check, Mic, Plus, Search, Table2, Workflow, type LucideIcon } from "lucide-react";

import { ServiceIcon } from "@/components/brand-icon";
import type { HeroJob, StepIcon } from "@/components/home/hero-jobs";
import { HeroThumb } from "@/components/home/hero-thumb";
import { Blob } from "@/components/shared/character";

const SYMBOLS: Record<StepIcon, LucideIcon> = { search: Search, app: AppWindow, table: Table2, workflow: Workflow, visual: ChartSpline, routine: CalendarClock };

/** What the visitor decided about the agent's last question. */
export type Decision = "waiting" | "approved" | "declined";

interface HeroChatProps {
  job: HeroJob;
  agentName: string;
  color: string;
  /** Finished steps, from 0 to 3; the answer appears after the last one. */
  steps: number;
  ready: boolean;
  decision: Decision;
  onDecide: (decision: Decision) => void;
}

function StepMark({ icon }: { icon: HeroJob["steps"][number]["icon"] }) {
  if ("logo" in icon) return <ServiceIcon name={icon.logo} className="size-[17px]" />;
  const Symbol = SYMBOLS[icon.symbol];
  return <Symbol aria-hidden className="size-[17px]" />;
}

function Result({ job, color, decision, onDecide }: Pick<HeroChatProps, "job" | "color" | "decision" | "onDecide">) {
  return (
    <div className="rounded-[22px] p-3.5 shadow-[0_0_0_1px_rgb(12_14_20/0.1),0_16px_30px_-22px_rgb(12_14_20/0.35)] desk:p-[18px]">
      <div className="flex flex-col gap-3.5 tab:flex-row tab:items-center tab:gap-5">
        <span className="block h-[126px] w-full flex-none overflow-hidden rounded-[14px] tab:w-[210px]">
          <HeroThumb kind={job.folder} />
        </span>
        <div className="min-w-0 flex-1">
          <span className="text-[14px] text-muted">{job.kind}</span>
          <b className="mt-0.5 block text-[21px] leading-tight tracking-[-0.03em] desk:text-[24px]">{job.title}</b>
          <a href={`#${job.folder}`} className="flex min-h-11 w-max items-center gap-1.5 text-[15px] font-semibold text-iris">
            Watch it get built <ArrowDown aria-hidden className="size-4" strokeWidth={2.2} />
          </a>
        </div>
      </div>
      <div className="mt-4 flex min-h-[62px] flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-3.5">
        <span>
          <b className="block text-[16px] leading-tight">{job.action.title}</b>
          <span className="text-[14.5px] text-muted">{job.action.note}</span>
        </span>
        {decision === "waiting" ? (
          <span className="flex gap-2">
            <button type="button" className="key" style={{ background: color }} onClick={() => onDecide("approved")}>
              <Check aria-hidden className="size-[17px]" strokeWidth={2.6} />
              {job.action.confirm}
            </button>
            <button type="button" className="key" onClick={() => onDecide("declined")}>
              Not now
            </button>
          </span>
        ) : (
          <span className={`enter flex min-h-11 items-center gap-2 font-semibold ${decision === "approved" ? "text-ok" : "text-muted"}`}>
            {decision === "approved" ? <Check aria-hidden className="size-[19px]" strokeWidth={2.6} /> : null}
            {decision === "approved" ? job.action.done : "Okay. Nothing changed."}
          </span>
        )}
      </div>
    </div>
  );
}

export function HeroChat({ job, agentName, color, steps, ready, decision, onDecide }: HeroChatProps) {
  return (
    <div
      role="group"
      aria-label="AgenticOS chat, interactive example"
      className="mx-auto flex w-full max-w-[1000px] flex-col rounded-[28px] bg-white text-left shadow-[0_0_0_1px_rgb(12_14_20/0.09),0_50px_100px_-24px_rgb(5_7_14/0.3)] desk:h-[680px]"
    >
      <div aria-hidden className="hidden gap-2 px-6 pt-[22px] desk:flex">
        {["#ff5f57", "#febc2e", "#28c840"].map((dot) => (
          <i key={dot} className="size-3 rounded-full" style={{ background: dot }} />
        ))}
      </div>
      <div className="mx-auto min-h-[640px] w-full max-w-[752px] flex-1 px-4 pb-4 pt-6 tab:min-h-[560px] desk:min-h-0 desk:pt-3.5">
        <div key={job.kind} aria-live="off" className="flex flex-col gap-4 text-[16px] leading-[1.45] desk:gap-[18px] desk:text-[17px]">
          <p className="enter max-w-[92%] self-end rounded-[22px] rounded-br-[6px] bg-key px-4 py-[11px] desk:px-5 desk:py-[13px]">{job.ask}</p>
          <div className="flex items-center gap-2.5">
            <Blob color={color} size={32} />
            <b>{agentName}</b>
            <span className="flex items-center gap-2 text-[15px] text-muted">
              {ready ? "Done" : "Working"}
              {ready ? null : <i className="spinner" />}
            </span>
          </div>
          <ul className="flex min-h-[81px] flex-col gap-1.5 text-[14.5px] text-muted">
            {job.steps.slice(0, steps).map((item) => (
              <li key={item.label} className="enter flex min-h-[23px] items-center gap-2">
                <span className="grid w-5 flex-none place-items-center">
                  <StepMark icon={item.icon} />
                </span>
                {item.label}
                <Check aria-hidden className="size-[15px] text-ok" strokeWidth={2.6} />
              </li>
            ))}
          </ul>
          {ready ? (
            <div className="enter grid gap-4">
              <p>
                <b>{job.answer}</b> {job.detail}
              </p>
              <Result job={job} color={color} decision={decision} onDecide={onDecide} />
            </div>
          ) : null}
        </div>
      </div>
      <div aria-hidden className="mx-auto w-full max-w-[800px] px-3 pb-3.5 desk:px-5 desk:pb-[22px]">
        <div className="flex items-center gap-2.5 rounded-[19px] py-2 pl-3.5 pr-2 text-[15px] text-muted shadow-[0_0_0_1px_rgb(12_14_20/0.12)]">
          <Plus className="size-5" />
          <span className="flex-1">Message {agentName}</span>
          <Mic className="size-5" />
          <span className="grid size-9 place-items-center rounded-full bg-ink text-white">
            <ArrowUp className="size-[18px]" strokeWidth={2.4} />
          </span>
        </div>
      </div>
    </div>
  );
}
