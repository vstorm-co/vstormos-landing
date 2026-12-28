import { Peeking } from "@/components/shared/character";
import { BrandMark, type MarkSource } from "@/components/shared/mark";
import { SceneCard, Section } from "@/components/shared/section";

interface Named {
  name: string;
  mark: MarkSource;
}

const ACCOUNTS: readonly (Named & { note?: string; connected: boolean })[] = [
  { name: "Claude", note: "Pro, Max", mark: { logo: "claude" }, connected: true },
  { name: "ChatGPT", note: "through Codex", mark: { logo: "openai" }, connected: true },
  { name: "Google Antigravity", mark: { logo: "antigravity" }, connected: false },
  { name: "Grok", mark: { logo: "grok" }, connected: false },
  { name: "Kimi Code", mark: { logo: "kimi" }, connected: false },
  { name: "Devin", mark: { logo: "devin" }, connected: false },
  { name: "Meta AI", mark: { logo: "meta" }, connected: false },
];

export function AccountList() {
  return (
    <div className="mx-auto max-w-[780px]">
      <Peeking agents={[0, 3, 4]} />
      <ul className="card px-3 py-2.5 desk:px-[26px] desk:py-[18px]">
        {ACCOUNTS.map((account) => (
          <li key={account.name} className="flex min-h-[60px] items-center gap-3.5 border-b border-ink/[0.08] px-1.5 py-[11px] last:border-0 desk:px-3.5">
            <BrandMark source={account.mark} size={28} />
            <span className="flex-1 text-[16px] font-semibold desk:text-[19px]">
              {account.name} <span className="text-[15px] font-normal text-muted">{account.note}</span>
            </span>
            <span className={`rounded-full px-3 py-1.5 text-[14px] font-semibold ${account.connected ? "bg-[#d8f5e9] text-[#075c42]" : "bg-key text-body"}`}>{account.connected ? "Connected" : "Add"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const SIGN_IN: readonly Named[] = [
  { name: "Claude", mark: { logo: "claude" } },
  { name: "ChatGPT", mark: { logo: "openai" } },
  { name: "Antigravity", mark: { logo: "antigravity" } },
  { name: "Grok", mark: { logo: "grok" } },
  { name: "Kimi Code", mark: { logo: "kimi" } },
  { name: "Devin", mark: { logo: "devin" } },
];
const PLAN_KEYS: readonly Named[] = [
  { name: "Kimi Code", mark: { logo: "kimi" } },
  { name: "Z.AI", mark: { provider: "zai" } },
  { name: "Alibaba", mark: { logo: "alibaba" } },
  { name: "Ollama Cloud", mark: { logo: "ollama" } },
  { name: "MiniMax", mark: { logo: "minimax" } },
  { name: "OpenCode", mark: { logo: "opencode" } },
];
const CODING_AGENTS: readonly Named[] = [
  { name: "Claude Code", mark: { logo: "claudecode" } },
  { name: "Codex", mark: { logo: "codex" } },
  { name: "Cursor", mark: { logo: "cursor" } },
  { name: "OpenCode", mark: { logo: "opencode" } },
  { name: "Cline", mark: { logo: "cline" } },
  { name: "Qwen", mark: { logo: "qwen" } },
];
const COMPANY_MODELS: readonly Named[] = [
  { name: "Azure", mark: { logo: "azure" } },
  { name: "Bedrock", mark: { provider: "bedrock" } },
  { name: "Google", mark: { logo: "gemini" } },
  { name: "Anthropic", mark: { provider: "anthropic" } },
  { name: "Mistral", mark: { logo: "mistral" } },
  { name: "Ollama", mark: { logo: "ollama" } },
];

function Marks({ items }: { items: readonly Named[] }) {
  return (
    <ul className="grid grid-cols-3 gap-[9px] desk:gap-3">
      {items.map((item) => (
        <li key={item.name} className="panel flex aspect-[1.35] flex-col items-center justify-center gap-[9px] text-center !text-[13px] font-semibold desk:!text-[15px]">
          <BrandMark source={item.mark} size={30} />
          {item.name}
        </li>
      ))}
    </ul>
  );
}

export function ModelSources() {
  return (
    <Section title="Four ways to bring a model.">
      <div className="bento">
        <SceneCard span="span-6" title="Sign in" body="Connect a personal plan. It works only in that person’s chats." color="#bbd1ff">
          <Marks items={SIGN_IN} />
        </SceneCard>
        <SceneCard span="span-6" title="Paste a plan key" body="Some coding plans give you a key. Add it once.">
          <Marks items={PLAN_KEYS} />
        </SceneCard>
        <SceneCard span="span-6" title="Use your coding agent" body="The desktop app hands software work to the agent on your computer.">
          <Marks items={CODING_AGENTS} />
        </SceneCard>
        <SceneCard span="span-6" title="Run company models" body="Company accounts or your own hardware, for shared agents and schedules." color="#ffc24b">
          <Marks items={COMPANY_MODELS} />
        </SceneCard>
      </div>
    </Section>
  );
}

const RULES = [
  { title: "Yours stays yours", body: "Nobody else’s chat can use your plan." },
  { title: "The same rules apply", body: "Roles, approvals and the audit log work as always." },
  { title: "Company work uses company models", body: "Schedules, workflows and website visitors never touch a personal plan." },
  { title: "Leaving is clean", body: "A person’s sign-ins are deleted. The agents they built stay." },
];

export function PlanRules() {
  return (
    <Section title="Personal plans, company rules.">
      <div className="bento">
        <SceneCard span="span-5" title="See what is left" body="Settings shows how much of each plan remains and when it resets." color="#5fe0b4">
          <div className="panel px-[22px] py-5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2.5">
                <BrandMark source={{ logo: "claude" }} size={24} />
                <b>Claude Max</b>
              </span>
              <span className="text-muted">Resets Monday</span>
            </div>
            <div className="mb-2.5 mt-[18px] h-3.5 overflow-hidden rounded-[7px] bg-key">
              <span className="block h-full w-[62%] rounded-[7px] bg-mint" />
            </div>
            <b className="figure text-[36px]">62% left</b>
          </div>
        </SceneCard>
        <ul className="card span-7 justify-center px-5 pb-3.5 pt-2 desk:px-[34px] desk:py-5">
          {RULES.map((rule) => (
            <li key={rule.title} className="border-b border-ink/[0.09] py-[18px] last:border-0">
              <b className="block text-[19px]">{rule.title}</b>
              <span className="text-[16.5px] text-body">{rule.body}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto mt-[22px] max-w-[600px] text-center text-[15px] text-muted">Each provider sets its own terms for using a plan outside its apps. Check them before you rely on it.</p>
    </Section>
  );
}
