import { Check, Clock, FileText, HardDrive, Lock, Server, Workflow } from "lucide-react";
import type { ReactNode } from "react";

import type { Point } from "@/compare";
import { AGENTS, Blob, Character, type AgentIndex } from "@/components/shared/character";
import { Initial, SourcedAnswer, TeamChat } from "@/components/shared/fragments";
import { BrandMark, CHANNELS, type MarkSource } from "@/components/shared/mark";

const row = "panel flex items-center gap-3 !rounded-[17px] px-3.5 py-3 !text-[16px]";

function Tick() {
  return <Check aria-hidden className="size-[18px] flex-none text-ok" strokeWidth={2.8} />;
}

const BUDGETS: readonly { agent: AgentIndex; spent: number; limit: number }[] = [
  { agent: 1, spent: 38, limit: 50 },
  { agent: 3, spent: 64, limit: 200 },
  { agent: 4, spent: 30, limit: 30 },
];

function Budget() {
  return (
    <ul className="grid gap-2.5">
      {BUDGETS.map(({ agent, spent, limit }) => (
        <li key={agent} className="panel px-4 py-3.5">
          <span className="flex items-center gap-2.5 text-[16px]">
            <Blob agent={agent} size={30} />
            <b className="flex-1">{AGENTS[agent].name}</b>
            <span className="tabular-nums">
              ${spent} of ${limit}
            </span>
          </span>
          <span className="mt-3 block h-2.5 overflow-hidden rounded-full bg-key">
            <span className="meter block h-full rounded-full" style={{ width: `${(spent / limit) * 100}%`, background: AGENTS[agent].color }} />
          </span>
          {spent === limit ? <span className="mt-2.5 block text-[15px] font-semibold">Stopped until next month</span> : null}
        </li>
      ))}
    </ul>
  );
}

function Approval() {
  return (
    <div className="panel p-5">
      <span className="flex items-center gap-2.5 text-[16px]">
        <Blob agent={1} size={34} />
        <b>Support wants to send a refund</b>
      </span>
      <p className="figure my-5 text-[46px] desk:text-[58px]">$84.00</p>
      <p className="flex items-center gap-2.5 text-[16px]">
        <Initial name="Maya" color="#ffd9e8" size={30} />
        Waits for Maya, not for Tom who asked
      </p>
      <span aria-hidden className="mt-5 grid grid-cols-2 gap-2">
        <span className="key">Decline</span>
        <span className="key !bg-ink text-white">Approve</span>
      </span>
    </div>
  );
}

function Channels() {
  return (
    <div className="relative">
      <ul className="grid grid-cols-2 gap-2.5">
        {CHANNELS.map((channel) => (
          <li key={channel.name} className="tag max-desk:!gap-2 max-desk:!px-3 text-[15px] desk:text-[16px]">
            <BrandMark source={channel.mark} size={20} />
            {channel.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

const MODELS: readonly { agent: AgentIndex; job: string; model: string; mark: MarkSource }[] = [
  { agent: 4, job: "Writes to customers", model: "Claude", mark: { logo: "claude" } },
  { agent: 0, job: "Counts the numbers", model: "GPT", mark: { logo: "openai" } },
  { agent: 3, job: "Reads long reports", model: "Gemini", mark: { logo: "gemini" } },
  { agent: 1, job: "Handles private files", model: "Your own", mark: { icon: HardDrive } },
];

function Models() {
  return (
    <ul className="grid gap-2">
      {MODELS.map((item) => (
        <li key={item.agent} className={row}>
          <Blob agent={item.agent} size={34} />
          <span className="min-w-0 flex-1 leading-tight">{item.job}</span>
          <span className="flex items-center gap-2 rounded-xl bg-key px-3 py-2 text-[15px] font-semibold">
            <BrandMark source={item.mark} size={18} />
            {item.model}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Hosting() {
  return (
    <div className="rounded-[26px] border-[3px] border-ink bg-white/70 p-4 desk:p-5">
      <b className="flex items-center gap-2.5 text-[18px]">
        <Server aria-hidden className="size-[22px]" />
        Your server
      </b>
      <div aria-hidden className="mt-4 grid grid-cols-5 gap-2">
        {AGENTS.map((agent, index) => (
          <Character key={agent.name} agent={index as AgentIndex} />
        ))}
      </div>
      <ul className="mt-4 grid gap-2 text-[16px]">
        {["Chats and files", "Keys and passwords", "Every record of what happened"].map((item) => (
          <li key={item} className="flex items-center gap-2.5 rounded-[14px] bg-white px-3.5 py-2.5">
            <Lock aria-hidden className="size-4 flex-none" strokeWidth={2.4} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Licence() {
  return (
    <div className="panel p-5 !text-[17px] desk:p-6">
      <b className="figure block text-[34px] desk:text-[42px]">Apache-2.0</b>
      <ul className="mt-5 grid gap-3">
        {["Use it at work", "Change the code", "Run it for your clients", "Put your own name on it"].map((right) => (
          <li key={right} className="flex items-center gap-2.5">
            <Tick />
            {right}
          </li>
        ))}
      </ul>
    </div>
  );
}

const ACCESS = [
  { name: "Maya", color: "#ffd9e8", can: "Can edit" },
  { name: "Tom", color: "#d5e3d2", can: "Can use" },
  { name: "Sales team", color: "#dce7ff", can: "Can use" },
];

function Ownership() {
  return (
    <div className="panel p-5">
      <span className="flex items-center gap-3.5">
        <span className="w-[64px]">
          <Character agent={1} />
        </span>
        <span>
          <b className="block text-[22px] tracking-[-0.03em]">Support</b>
          <span className="text-[16px] text-muted">Version 7, live since Monday</span>
        </span>
      </span>
      <ul className="mt-4 grid gap-2.5 text-[16px]">
        {ACCESS.map((person) => (
          <li key={person.name} className="flex items-center gap-2.5">
            <Initial name={person.name} color={person.color} size={32} />
            <span className="flex-1">{person.name}</span>
            <b className="rounded-xl bg-key px-3 py-1.5 text-[15px]">{person.can}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

const RECORD = [
  { time: "14:02", what: "Read the customer’s email", note: "$0.01" },
  { time: "14:02", what: "Checked the order in Stripe", note: "$0.01" },
  { time: "14:03", what: "Asked for a refund of $84", note: "Waited" },
  { time: "14:09", what: "Maya approved it", note: "Signed" },
];

function RecordLog() {
  return (
    <ol className="panel grid gap-0 px-4 py-2 !text-[16px]">
      {RECORD.map((entry) => (
        <li key={entry.what} className="flex items-center gap-3 border-b border-ink/[0.08] py-3 last:border-0">
          <span className="w-[44px] flex-none tabular-nums text-muted">{entry.time}</span>
          <span className="flex-1 leading-tight">{entry.what}</span>
          <b className="text-[15px]">{entry.note}</b>
        </li>
      ))}
    </ol>
  );
}

function Steps() {
  return (
    <ol className="grid gap-2">
      {[
        { agent: 0 as AgentIndex, text: "Read the new order" },
        { agent: 3 as AgentIndex, text: "Check the stock" },
        { agent: 1 as AgentIndex, text: "Ask Maya if it’s over $500" },
        { agent: 4 as AgentIndex, text: "Send the confirmation" },
      ].map((step, index) => (
        <li key={step.text} className={`${row} w-[88%]`} style={{ marginLeft: `${index * 4}%` }}>
          <Blob agent={step.agent} size={30} />
          <b className="flex-1">{step.text}</b>
          <Workflow aria-hidden className="size-[18px] text-muted" />
        </li>
      ))}
    </ol>
  );
}

function RightAway() {
  return (
    <ol className="grid gap-2">
      <li className={row}>
        <span className="tabular-nums text-muted">14:05</span>
        <span className="flex-1">Urgent email from a customer</span>
      </li>
      <li className={row}>
        <span className="tabular-nums text-muted">14:05</span>
        <Blob agent={1} size={30} />
        <span className="flex-1">Support starts to read it</span>
      </li>
      <li className={`${row} !bg-ink text-white`}>
        <span className="tabular-nums">14:06</span>
        <Clock aria-hidden className="size-[18px]" />
        <b className="flex-1">A reply is ready for you</b>
      </li>
    </ol>
  );
}

function Upgrade() {
  return (
    <div className="grid gap-2.5">
      <div className="flex flex-wrap gap-2">
        {["Chat", "Model gateway", "Traces", "Workflows", "Sign-in", "Search"].map((part) => (
          <span key={part} className="rounded-xl border-2 border-dashed border-ink/40 px-3.5 py-2 text-[15px] font-semibold">
            {part}
          </span>
        ))}
      </div>
      <div className="panel mt-2 flex items-center gap-3.5 p-4 !text-[17px]">
        <span className="w-[54px]">
          <Character agent={2} />
        </span>
        <b className="flex-1">One application, one upgrade</b>
        <Tick />
      </div>
    </div>
  );
}

function FileAnswer() {
  return (
    <div className="grid gap-3">
      <SourcedAnswer />
      <span className={`${row} justify-self-start`}>
        <FileText aria-hidden className="size-5" />
        See which part of the file it used
      </span>
    </div>
  );
}

/** Which picture shows a difference; the first that matches its title and isn't on the page yet. */
const SCENES: readonly { match: RegExp; Scene: () => ReactNode }[] = [
  { match: /licen[cs]e|open source|open code|platform itself|open where|free for business/i, Scene: Licence },
  { match: /approv|limit on every action|rules the platform/i, Scene: Approval },
  { match: /budget|spend|bill|money|cost|seat fee|sales process|limits on/i, Scene: Budget },
  { match: /channel|teams, phone|anyone can reach|every tool|already work/i, Scene: Channels },
  { match: /model/i, Scene: Models },
  { match: /upgrade instead/i, Scene: Upgrade },
  { match: /server|hosting|cloud|europe|data that stays|separate room|does not move/i, Scene: Hosting },
  { match: /knowledge/i, Scene: FileAnswer },
  { match: /right away/i, Scene: RightAway },
  { match: /steps you can/i, Scene: Steps },
  { match: /governance|control|audit|record|identity|review/i, Scene: RecordLog },
  { match: /team shares|whole team|not one person/i, Scene: TeamChat },
  { match: /agent|business|organization|somebody|company/i, Scene: Ownership },
];
const SPARE = [Ownership, RecordLog, Hosting, Models, Channels, Approval, TeamChat, Budget];

export function scenesFor(points: readonly Point[]): readonly (() => ReactNode)[] {
  const used = new Set<() => ReactNode>();
  return points.map((point) => {
    const scene = SCENES.find((item) => item.match.test(point.title) && !used.has(item.Scene))?.Scene ?? SPARE.find((item) => !used.has(item));
    if (scene === undefined) throw new Error(`No picture left for "${point.title}"`);
    used.add(scene);
    return scene;
  });
}
