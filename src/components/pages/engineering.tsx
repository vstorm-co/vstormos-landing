import { AppWindow, ArrowRight, CalendarClock, MessageCircle, Workflow } from "lucide-react";

import { CodeTabs, type CodeTab } from "@/components/pages/code-tabs";
import { Character } from "@/components/shared/character";
import { linkProps } from "@/components/shared/links";
import { BrandMark, type MarkSource } from "@/components/shared/mark";
import { SceneCard, Section } from "@/components/shared/section";
import { links } from "@/content";
import { MCP_CLIENT_NAME, MCP_CLIENTS, mcpSnippet } from "@/lib/mcp-snippets";

const CHANGES = [
  { name: "Monthly budget", before: "$40", after: "$80" },
  { name: "Publishing apps", before: "Go", after: "Ask me" },
  { name: "Model", before: "Sonnet", after: "Opus" },
] as const;

function VersionHistory() {
  return (
    <div className="panel p-4 !text-[16px] desk:p-5">
      <div className="flex items-center gap-3">
        <span aria-hidden className="w-11">
          <Character agent={0} />
        </span>
        <b className="flex-1 text-[19px] tracking-[-0.02em]">Finance Analyst</b>
        <span className="rounded-xl bg-mint px-3 py-1.5 text-[15px] font-semibold">Version 5</span>
      </div>
      <ul className="mt-4 grid gap-2">
        {CHANGES.map((change) => (
          <li key={change.name} className="flex items-center justify-between gap-3 rounded-[14px] bg-tile px-3.5 py-3">
            {change.name}
            <span className="flex items-center gap-2 whitespace-nowrap">
              <s className="text-muted">{change.before}</s>
              <ArrowRight aria-hidden className="size-4" strokeWidth={2.4} />
              <b>{change.after}</b>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const SPANS = [
  { name: "Prompt", from: 0, width: 12, color: "#bbd1ff" },
  { name: "Search knowledge", from: 12, width: 22, color: "#5fe0b4" },
  { name: "Read page", from: 34, width: 14, color: "#5fe0b4" },
  { name: "Ask for approval", from: 48, width: 18, color: "#ffc24b" },
  { name: "Write answer", from: 66, width: 34, color: "#ff9fc6" },
];

function RunTrace() {
  return (
    <div className="panel px-5 py-[18px]">
      <div className="mb-3.5 flex justify-between">
        <b>Run 1,204</b>
        <span className="text-muted">8.4 s, $0.03</span>
      </div>
      {SPANS.map((span) => (
        <div key={span.name} className="grid grid-cols-[118px_1fr] items-center py-1.5 text-[14px] desk:grid-cols-[150px_1fr] desk:text-[15px]">
          {span.name}
          <span className="rounded-[10px] bg-tile">
            <span className="block h-5 rounded-[10px]" style={{ marginLeft: `${span.from}%`, width: `${span.width}%`, background: span.color }} />
          </span>
        </div>
      ))}
    </div>
  );
}

const CALLERS: readonly { name: string; mark: MarkSource }[] = [
  { name: "Chat", mark: { icon: MessageCircle } },
  { name: "Routine", mark: { icon: CalendarClock } },
  { name: "Workflow", mark: { icon: Workflow } },
  { name: "HTTP API", mark: { icon: AppWindow } },
];

function Callers() {
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-3.5">
      <ul className="grid gap-2">
        {CALLERS.map((caller) => (
          <li key={caller.name} className="tag text-[16px]">
            <BrandMark source={caller.mark} size={19} />
            {caller.name}
          </li>
        ))}
      </ul>
      <span aria-hidden className="bob block w-[120px] desk:w-[170px]">
        <Character agent={0} />
      </span>
    </div>
  );
}

const MCP_TABS: readonly CodeTab[] = MCP_CLIENTS.map((client) => ({ name: MCP_CLIENT_NAME[client], code: mcpSnippet(client, "browser") }));

export function Extend() {
  return (
    <Section title="Your business builds agents. You extend them.">
      <div className="bento">
        <SceneCard span="span-6" title="Every change is a version" body="See what changed, go back in one click, or export the agent to your repository." color="#ffc24b">
          <VersionHistory />
        </SceneCard>
        <SceneCard span="span-6" title="See every step" body="Each run keeps its tools, timing and cost.">
          <RunTrace />
        </SceneCard>
        <SceneCard span="span-5" title="One runner everywhere" body="The same agent, budget and approvals, whoever calls it.">
          <Callers />
        </SceneCard>
        <SceneCard span="span-7" title="Drive it from your editor" body="Add AgenticOS as an MCP server and sign in through the browser." color="#bbd1ff">
          <CodeTabs tabs={MCP_TABS} label="MCP client" className="min-h-[190px] [&_pre]:!whitespace-pre-wrap [&_pre]:![overflow-wrap:anywhere]" />
        </SceneCard>
      </div>
    </Section>
  );
}

const STACK: readonly { name: string; mark: MarkSource }[] = [
  { name: "Pydantic AI", mark: { brand: "pydantic" } },
  { name: "Python", mark: { logo: "python" } },
  { name: "FastAPI", mark: { logo: "fastapi" } },
  { name: "PostgreSQL", mark: { logo: "postgres" } },
  { name: "Redis or Valkey", mark: { logo: "valkey" } },
  { name: "Next.js", mark: { logo: "nextjs" } },
  { name: "Docker", mark: { logo: "docker" } },
];

const START = [
  { title: "Architecture", body: "How a run moves through the code.", href: links.architecture },
  { title: "Add a capability", body: "A tool, its settings and its scopes.", href: links.addCapability },
  { title: "HTTP API", body: "Run agents and stream answers.", href: links.api },
  { title: "MCP server", body: "Drive agents from your coding assistant.", href: links.mcp },
  { title: "Contributing", body: "How changes are proposed and reviewed.", href: links.contributing },
] as const;

export function Stack() {
  return (
    <Section title="Built on tools you know.">
      <ul className="mb-10 flex flex-wrap justify-center gap-[9px] desk:mb-[70px] desk:gap-3.5">
        {STACK.map((item) => (
          <li key={item.name} className="tag desk:!px-6 desk:!py-[18px] desk:text-[21px]">
            <BrandMark source={item.mark} size={26} />
            {item.name}
          </li>
        ))}
      </ul>
      <div className="bento">
        {START.map((item, index) => (
          <a key={item.title} {...linkProps(item.href)} className={`card gap-1.5 p-5 desk:px-[30px] desk:py-7 ${index < 3 ? "span-4" : "span-6"}`}>
            <span className="flex items-center justify-between">
              <h3 className="heading">{item.title}</h3>
              <ArrowRight aria-hidden className="size-[22px]" strokeWidth={2.2} />
            </span>
            <span className="text-[16.5px] leading-snug text-body">{item.body}</span>
          </a>
        ))}
      </div>
    </Section>
  );
}
