import { GitBranch, MousePointer2, Workflow } from "lucide-react";
import { useState, type ReactNode } from "react";
import { LeadDemo } from "@/components/lead-demo";

import { Blob } from "@/components/blob";
import { BrandIcon, Mark, ServiceIcon, providerGlyph } from "@/components/brand-icon";
import type { ExplorerId } from "@/content";

/*
 * Each window has a width it is drawn for and reflows below it, so its text
 * stays readable on a phone.
 * Names, companies and figures are fictional demo data.
 */

const AGENT = {
  chief: "#d8c84a",
  support: "#f2b8c6",
  sales: "#f5cdb6",
  finance: "#1fb58f",
  legal: "#a99cf2",
  writer: "#bbd1ff",
  triage: "#4f7cf7",
} as const;

const PEOPLE = {
  MC: "#f0a77f",
  JR: "#8b7cf0",
  TB: "#7fb4f0",
} as const;

export const WINDOW_WIDTH: Record<ExplorerId, number> = {
  agents: 580,
  chats: 600,
  memory: 580,
  computer: 690,
  tables: 680,
  workflows: 660,
  knowledge: 660,
};

function Win({ head, children }: { head: ReactNode; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white text-left text-[12.5px] leading-snug text-ink shadow-[0_20px_45px_-22px_rgba(45,34,94,0.3)] ring-1 ring-black/5">
      <div className="flex items-center gap-2.5 border-b border-[#eeedf2] px-4 py-3">{head}</div>
      <div className="p-4">{children}</div>
    </div>
  );
}

function Face({ color, size = "size-6" }: { color: string; size?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-lg bg-[#f3f2f7] ${size}`}>
      <Blob color={color} className="size-[78%]" />
    </span>
  );
}

function Person({ initials }: { initials: keyof typeof PEOPLE }) {
  return (
    <span
      className="grid size-6 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-white ring-2 ring-white"
      style={{ background: PEOPLE[initials] }}
    >
      {initials}
    </span>
  );
}

const CHIP = {
  plain: "bg-[#f1f0f5] text-[#5b5868]",
  ok: "bg-[#e3f5ec] text-[#167a4c]",
  warn: "bg-[#fdf1dc] text-[#9a5b06]",
  violet: "bg-[#ecebfd] text-[#4b44c4]",
} as const;

function Chip({ tone = "plain", children }: { tone?: keyof typeof CHIP; children: ReactNode }) {
  return (
    <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium ${CHIP[tone]}`}>
      {children}
    </span>
  );
}

function Label({ children }: { children: ReactNode }) {
  return (
    <p className="mb-1.5 mt-3 text-[10.5px] font-semibold uppercase tracking-[0.05em] text-[#8a8796] first:mt-0">
      {children}
    </p>
  );
}

const Title = ({ children }: { children: ReactNode }) => (
  <b className="truncate text-[13.5px] font-semibold">{children}</b>
);
const Spacer = () => <span className="flex-1" />;

function AgentWindow() {
  const [enabled, setEnabled] = useState(["Knowledge", "Memory", "Web browser", "Delegation", "Guardrails"]);
  const [version, setVersion] = useState(7);
  const [dirty, setDirty] = useState(false);
  return (
    <Win
      head={
        <>
          <Face color={AGENT.legal} />
          <Title>Contract Reviewer</Title>
          <Chip tone={dirty ? "warn" : "ok"}>{dirty ? "Draft" : "Published · v" + version}</Chip>
          <Spacer />
          <button type="button" disabled={!dirty} className="demo-action" onClick={()=>{ setVersion(version + 1); setDirty(false); }}>Publish</button>
        </>
      }
    >
      <Label>Instructions</Label>
      <p className="rounded-[10px] border border-[#e7e6ee] px-3 py-2 text-[#3b3846]">
        Review supplier contracts against our checklist. Flag price clauses, notice periods and liability caps. Cite the page for every finding.
      </p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div>
          <Label>Model</Label>
          <span className="flex items-center gap-2 rounded-[10px] border border-[#e7e6ee] px-3 py-2">
            <Mark glyph={providerGlyph("anthropic")} className="size-3.5" />
            Claude · profile “Legal”
          </span>
        </div>
        <div>
          <Label>Budget</Label>
          <span className="block rounded-[10px] border border-[#e7e6ee] px-3 py-2">€40 a month · alert at 80%</span>
        </div>
      </div>
      <Label>Capabilities</Label>
      <div className="grid grid-cols-3 gap-2">
        {["Knowledge","Memory","Web browser","Sandbox","Delegation","Guardrails"].map((item) => {
          const on = enabled.includes(item);
          return <button type="button" key={item} role="switch" aria-checked={on} className="demo-switch"
            onClick={()=>{ setDirty(true); setEnabled(on ? enabled.filter(c=>c!==item) : [...enabled,item]); }}>
            {item}<i />
          </button>
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#eeedf2] pt-3 text-[#5b5868]">
        Send email <Chip tone="warn">Ask first</Chip>
        <span className="ml-3">Write to tables</span> <Chip>Runs freely</Chip>
      </div>
    </Win>
  );
}

function Mention({ color, children }: { color: string; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-[#ecebfd] px-1.5 py-px font-medium text-[#4b44c4]">
      <Blob color={color} className="size-3" />
      {children}
    </span>
  );
}

function ChatWindow() {
  return (
    <Win
      head={
        <>
          <span className="grid size-7 place-items-center rounded-lg bg-[#f1f0f5] text-[10.5px] font-semibold text-[#5b5868]">SC</span>
          <span className="min-w-0">
            <Title>Supplier contract</Title>
            <small className="block text-[11px] text-faint">Chat · nordic-steel-agreement.pdf</small>
          </span>
          <Spacer />
          <span className="flex -space-x-1.5">
            <Person initials="JR" />
            <Person initials="MC" />
          </span>
          <span className="text-[11.5px] text-muted">2 here</span>
        </>
      }
    >
      <div className="space-y-3.5">
        <div className="flex gap-2.5">
          <Person initials="JR" />
          <div>
            <b className="text-[12px]">You</b>
            <p className="mt-0.5">
              <Mention color={AGENT.legal}>Legal</Mention> <Mention color={AGENT.finance}>Finance Analyst</Mention> can we sign the Nordic Steel agreement this week?
            </p>
          </div>
        </div>
        <div className="flex gap-2.5">
          <Face color={AGENT.legal} />
          <div>
            <b className="text-[12px]">Legal</b> <small className="text-faint">brought into this chat</small>
            <p className="mt-0.5">Clause 7 lets them raise prices on 30 days’ notice, with no cap. I’d ask for 60 days and 5% a year.</p>
            <span className="mt-1.5 inline-flex rounded-md border border-[#e7e6ee] px-2 py-0.5 text-[11px] text-muted">nordic-steel-agreement.pdf · p. 4</span>
          </div>
        </div>
        <div className="flex gap-2.5">
          <Face color={AGENT.finance} />
          <div>
            <b className="text-[12px]">Finance Analyst</b> <small className="text-faint">read Legal’s answer</small>
            <p className="mt-0.5">Paying in 60 days fits our cash plan. Legal’s cap is the only change I’d ask for.</p>
          </div>
        </div>
        <p className="flex items-center gap-2 text-[11.5px] text-muted">
          <Person initials="MC" />
          Maya is typing
          <span className="explorer-dots inline-flex gap-0.5" aria-hidden>
            <i /> <i /> <i />
          </span>
        </p>
      </div>
      <div className="mt-3.5 flex items-center justify-between rounded-[12px] border border-[#e7e6ee] px-3 py-2 text-faint">
        Message Supplier contract, or type @ to bring someone in
        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-ink text-[10px] text-white">↑</span>
      </div>
    </Win>
  );
}

function FileTag({ kind }: { kind: "PDF" | "XLS" | "MD" }) {
  const tone = { PDF: "bg-[#fde2e1] text-[#b42318]", XLS: "bg-[#dcf5e6] text-[#167a4c]", MD: "bg-[#e6e9fb] text-[#3e4bb8]" }[kind];
  return <i className={`w-8 shrink-0 rounded px-1 py-px text-center text-[9.5px] font-bold not-italic ${tone}`}>{kind}</i>;
}

function MemoryRow({ tone, kind, text, source }: { tone: keyof typeof CHIP; kind: string; text: ReactNode; source: string }) {
  return (
    <div className="memory-row grid grid-cols-[86px_minmax(0,1fr)_auto] items-start gap-x-3 border-b border-[#f0eff4] py-2.5 last:border-0">
      <span><Chip tone={tone}>{kind}</Chip></span>
      <div>
        <p>{text}</p>
        <small className="text-[11px] text-faint">{source}</small>
      </div>
      <span className="flex gap-2 text-[11px] text-accent">
        <u>Correct</u>
        <u>Forget</u>
      </span>
    </div>
  );
}

function MemoryWindow() {
  return (
    <Win
      head={
        <>
          <Face color={AGENT.chief} />
          <Title>Memory</Title>
          <Chip>Chief of Staff</Chip>
          <Spacer />
          <span className="flex rounded-full bg-[#f1f0f5] p-0.5 text-[11px]">
            <b className="rounded-full bg-white px-2 py-0.5 font-medium shadow-sm">Facts</b>
            <span className="px-2 py-0.5 text-muted">Notes</span>
            <span className="px-2 py-0.5 text-muted">Past chats</span>
          </span>
        </>
      }
    >
      <MemoryRow tone="violet" kind="Preference" text="Maya wants the weekly digest as five bullets, decisions first." source="from a chat · 3 Dec · only Maya" />
      <MemoryRow tone="ok" kind="Decision" text="Refunds over €75 need a person’s approval." source="from the Ops project · 28 Nov · team" />
      <MemoryRow tone="plain" kind="Fact" text="Nordic Steel’s contract renews on 1 March; notice is 60 days." source="from nordic-steel-agreement.pdf, p. 4 · team" />
      <div className="grid grid-cols-[86px_minmax(0,1fr)] gap-x-3 pt-2.5 opacity-55">
        <span><Chip>Fact</Chip></span>
        <p><s>Notice is 30 days.</s> Replaced by the line above. <small className="text-faint">corrected 10 Dec</small></p>
      </div>
    </Win>
  );
}

function Step({ state, children }: { state: "done" | "now" | "ask"; children: ReactNode }) {
  const dot = { done: "bg-ok", now: "bg-accent explorer-pulse", ask: "bg-[#e5a50a]" }[state];
  return (
    <li className="flex gap-2">
      <i className={`mt-[5px] size-2 shrink-0 rounded-full ${dot}`} />
      <span className={state === "done" ? "text-muted" : ""}>{children}</span>
    </li>
  );
}

function Decision({ onChoose }: { onChoose?: (result: string) => void }) {
  const [result, setResult] = useState("");
  const pick = (outcome: string) => { setResult(outcome); onChoose?.(outcome); };
  return <span className="demo-decision">
    {result ? <><b role="status">{result}</b><button type="button" onClick={()=>pick("")}>Reset</button></> :
      <><button type="button" className="demo-action" onClick={()=>pick("Approved")}>Approve</button>
      <button type="button" onClick={()=>pick("Rejected")}>Reject</button></>}
  </span>;
}

function BrowserWindow() {
  const rows = [
    ["INV-2207", "14 Dec", "€68,900"],
    ["INV-2191", "02 Jan", "€12,400"],
    ["INV-2188", "09 Jan", "€3,150"],
  ] as const;
  return (
    <Win
      head={
        <>
          <Face color={AGENT.finance} />
          <Title>Finance Analyst</Title>
          <Chip>Web browser</Chip>
          <Spacer />
          <Chip tone="ok">Working</Chip>
        </>
      }
    >
      <div className="grid grid-cols-[200px_minmax(0,1fr)] gap-4">
        <ol className="space-y-2.5 text-[12px]">
          <Step state="done">Opened the supplier portal</Step>
          <Step state="done">Signed in with the saved account</Step>
          <Step state="done">Clicked <b>Invoices</b>, filtered by <b>Nordic Steel</b></Step>
          <Step state="now">Reading 3 open invoices</Step>
          <Step state="ask">
            Pay invoice INV-2207?
            <span className="mt-1.5 block"><Decision /></span>
          </Step>
        </ol>
        <div className="overflow-hidden rounded-xl border border-[#e7e6ee]">
          <div className="flex items-center gap-1.5 border-b border-[#eeedf2] bg-[#f7f6fa] px-2.5 py-1.5">
            <i className="size-2 rounded-full bg-[#e5e4ea]" />
            <i className="size-2 rounded-full bg-[#e5e4ea]" />
            <i className="size-2 rounded-full bg-[#e5e4ea]" />
            <span className="ml-1.5 flex-1 truncate rounded-md bg-white px-2 py-0.5 text-[10.5px] text-muted">portal.nordicsteel.example/invoices</span>
          </div>
          <div className="relative p-3">
            <div className="mb-2 flex items-center gap-2">
              <b className="text-[13px]">Invoices</b>
              <span className="rounded-md bg-[#ecebfd] px-1.5 py-px text-[10.5px] text-[#4b44c4]">Supplier: Nordic Steel ✕</span>
            </div>
            <table className="w-full text-[11.5px]">
              <thead>
                <tr className="text-left text-[10.5px] text-faint">
                  <th className="pb-1 font-medium">No.</th>
                  <th className="pb-1 font-medium">Due</th>
                  <th className="pb-1 font-medium">Amount</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.map(([no, due, amount], index) => (
                  <tr key={no} className={`border-t border-[#f0eff4] ${index === 0 ? "bg-[#f4f3ff]" : ""}`}>
                    <td className="py-1.5">{no}</td>
                    <td>{due}</td>
                    <td>{amount}</td>
                    <td className="text-right">
                      <span className="rounded-md border border-[#e7e6ee] px-2 py-0.5 text-[10.5px]">Pay</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <MousePointer2 aria-hidden className="explorer-cursor absolute size-4 fill-ink text-white" />
          </div>
        </div>
      </div>
    </Win>
  );
}

function Node({ icon, title, detail, wait = false, style }: { icon: ReactNode; title: string; detail: string; wait?: boolean; style: { left: number; top: number } }) {
  return (
    <div
      className={`flow-node absolute flex w-[190px] items-center gap-2.5 rounded-xl border bg-white px-3 py-2.5 shadow-[0_8px_20px_-12px_rgba(22,20,31,0.35)] ${wait ? "explorer-wait border-[#e5a50a]" : "border-[#e7e6ee]"}`}
      style={style}
    >
      {icon}
      <span className="min-w-0">
        <b className="block text-[12px] leading-tight">{title}</b>
        <small className="text-[10.5px] text-faint">{detail}</small>
      </span>
    </div>
  );
}

function IconBox({ children, bg = "#f3f2f7" }: { children: ReactNode; bg?: string }) {
  return (
    <span className="grid size-7 shrink-0 place-items-center rounded-lg text-[13px]" style={{ background: bg }}>
      {children}
    </span>
  );
}

function FlowWindow() {
  return (
    <Win
      head={
        <>
          <span className="grid size-7 place-items-center rounded-lg bg-[#ecebfd] text-[#4b44c4]"><Workflow className="size-4" /></span>
          <Title>Refunds over €75</Title>
          <Chip tone="ok">Published · v3</Chip>
          <Spacer />
          <Chip>Active</Chip>
        </>
      }
    >
      <div className="flow-canvas relative h-[250px] rounded-xl bg-[radial-gradient(#dcdae4_1px,transparent_1px)] [background-size:16px_16px]">
        <svg className="absolute inset-0 size-full" viewBox="0 0 628 250" aria-hidden fill="none">
          <g className="explorer-wire" stroke="#b9b6c6" strokeWidth="1.6">
            <path d="M200 52 H 216" />
            <path d="M406 52 H 422" />
            <path d="M516 80 C 516 130, 110 120, 110 166" />
            <path d="M516 80 V 166" />
            <path d="M206 194 H 422" />
          </g>
        </svg>
        <Node style={{ left: 10, top: 24 }} icon={<IconBox><ServiceIcon name="shopify" className="size-4" /></IconBox>} title="New refund request" detail="Shopify trigger" />
        <Node style={{ left: 216, top: 24 }} icon={<Face color={AGENT.support} size="size-7" />} title="Check the refund policy" detail="Agent · Support Desk" />
        <Node style={{ left: 422, top: 24 }} icon={<IconBox><GitBranch className="size-4" /></IconBox>} title="Over €75?" detail="Branch" />
        <Node wait style={{ left: 16, top: 166 }} icon={<Person initials="MC" />} title="Ask Maya to approve" detail="Waiting · told in Slack" />
        <Node style={{ left: 422, top: 166 }} icon={<IconBox><BrandIcon name="stripe" className="size-4" /></IconBox>} title="Send the refund" detail="Stripe" />
        <span className="flow-label absolute left-[300px] top-[112px] rounded-full bg-white px-2 text-[10.5px] text-muted ring-1 ring-[#e7e6ee]">yes</span>
        <span className="flow-label absolute left-[524px] top-[112px] rounded-full bg-white px-2 text-[10.5px] text-muted ring-1 ring-[#e7e6ee]">no</span>
      </div>
    </Win>
  );
}

function KnowledgeWindow() {
  return (
    <Win
      head={
        <>
          <span className="grid size-7 place-items-center rounded-lg bg-[#e6e9fb]"><ServiceIcon name="gdrive" className="size-4" /></span>
          <Title>Contracts</Title>
          <Chip>Synced from Google Drive · 214 files</Chip>
          <Spacer />
          <Chip tone="ok">Indexed</Chip>
        </>
      }
    >
      <div className="knowledge-split grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-4">
        <div className="rounded-xl border border-[#e7e6ee] bg-[#fbfbfd] p-3">
          <p className="mb-2 flex items-center gap-2 text-[11px] text-muted"><FileTag kind="PDF" />nordic-steel-agreement.pdf · page 4</p>
          <div className="space-y-1.5">
            <i className="block h-1.5 w-[92%] rounded bg-[#e5e4ea]" />
            <i className="block h-1.5 w-[80%] rounded bg-[#e5e4ea]" />
            <i className="block rounded bg-[#fff1c2] px-1.5 py-1 text-[10.5px] not-italic text-ink">7.2 The Supplier may adjust prices on thirty (30) days’ written notice.</i>
            <i className="block h-1.5 w-[86%] rounded bg-[#e5e4ea]" />
            <i className="block h-1.5 w-[64%] rounded bg-[#e5e4ea]" />
            <i className="block h-1.5 w-[90%] rounded bg-[#e5e4ea]" />
          </div>
          <p className="mt-3 text-[10.5px] text-faint">The text the agent will read, beside the page</p>
        </div>
        <div className="space-y-3">
          <div className="flex gap-2">
            <Person initials="JR" />
            <p className="rounded-xl bg-[#f1f0f5] px-3 py-2">What notice does Nordic Steel need before a price change?</p>
          </div>
          <div className="flex gap-2">
            <Face color={AGENT.legal} />
            <div>
              <p>Thirty days’ written notice, with no cap on the change.</p>
              <span className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-[#ecebfd] px-1.5 py-0.5 text-[10.5px] text-[#4b44c4]">[1] nordic-steel-agreement.pdf · p. 4</span>
            </div>
          </div>
          <p className="flex items-center gap-1.5 text-[10.5px] text-faint">
            <ServiceIcon name="postgres" className="size-3.5" />
            Embeddings in your own Postgres
          </p>
        </div>
      </div>
    </Win>
  );
}

export const EXPLORER_WINDOWS: Record<ExplorerId, () => ReactNode> = {
  agents: AgentWindow,
  chats: ChatWindow,
  memory: MemoryWindow,
  computer: BrowserWindow,
  tables: LeadDemo,
  workflows: FlowWindow,
  knowledge: KnowledgeWindow,
};
