import { BrandMark, type MarkSource } from "@/components/shared/mark";
import { SceneCard, Section } from "@/components/shared/section";

interface Named {
  name: string;
  mark: MarkSource;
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
    <Section id="models" title="Bring the AI plan you already pay for." lead="AI models are not in the price. Connect a personal plan, a key or your company’s models.">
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
      <p className="mx-auto mt-[22px] max-w-[600px] text-center text-[15px] text-muted">Each provider sets its own terms for using a plan outside its apps. Check them before you rely on it.</p>
    </Section>
  );
}
