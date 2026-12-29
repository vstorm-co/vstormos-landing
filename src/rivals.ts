import { Bot, PawPrint } from "lucide-react";

import type { MarkSource } from "@/components/shared/mark";
import type { AgentIndex } from "@/components/shared/character";

/** What the comparison pages show beside the text in `compare.ts`: a mark for every product, and how the products group. */

/** Two marks for a page that compares AgenticOS with a pair of products. */
export const RIVAL_MARKS: Readonly<Record<string, readonly MarkSource[]>> = {
  "chatgpt-enterprise": [{ logo: "openai" }],
  "claude-enterprise": [{ logo: "claude" }],
  "slack-agents": [{ logo: "slack" }],
  sauna: [{ file: "sauna.svg" }],
  "grok-bot": [{ file: "grokbot.svg" }],
  kortix: [{ file: "kortix.svg" }],
  lobehub: [{ file: "lobehub.svg" }],
  agno: [{ file: "agno.webp" }],
  openagents: [{ file: "openagents.webp" }],
  openhuman: [{ file: "openhuman.svg" }],
  "open-webui-librechat": [{ file: "openwebui.svg" }, { file: "librechat.webp" }],
  onyx: [{ file: "onyx.webp" }],
  "diy-stack": [{ brand: "pydantic" }, { logo: "python" }],
  langdock: [{ file: "langdock.webp" }],
  dust: [{ file: "dust.webp" }],
  mistral: [{ logo: "mistral" }],
  deepset: [{ file: "deepset.webp" }],
  "copilot-studio": [{ logo: "copilot" }],
  n8n: [{ brand: "n8n" }],
  dify: [{ file: "dify.svg" }],
  openbot: [{ file: "openbot.webp" }],
  "openai-dots": [{ logo: "openai" }],
  muse: [{ file: "muse.svg" }],
  "claude-duet": [{ logo: "claude" }],
  "gemini-enterprise": [{ logo: "gemini" }],
  "microsoft-agent-365": [{ brand: "microsoft" }],
  "claude-code": [{ logo: "claudecode" }],
  codex: [{ logo: "codex" }],
  opencode: [{ logo: "opencode" }],
  // Neither publishes a mark we may redistribute.
  viktor: [{ icon: Bot }],
  openclaw: [{ icon: PawPrint }],
};

export function rivalMarks(slug: string): readonly MarkSource[] {
  const marks = RIVAL_MARKS[slug];
  if (marks === undefined) throw new Error(`The comparison "${slug}" has no logo in rivals.ts`);
  return marks;
}

export const RIVAL_GROUPS: readonly { title: string; color?: string; span: string; slugs: readonly string[] }[] = [
  { title: "For the whole team", color: "#bbd1ff", span: "span-7", slugs: ["chatgpt-enterprise", "claude-enterprise", "gemini-enterprise", "slack-agents", "viktor", "sauna", "grok-bot"] },
  { title: "Open source", span: "span-5", slugs: ["kortix", "lobehub", "agno", "openagents", "openhuman"] },
  { title: "Self-hosted chat and search", span: "span-5", slugs: ["open-webui-librechat", "onyx", "diy-stack"] },
  { title: "From Europe", color: "#ffc24b", span: "span-7", slugs: ["langdock", "dust", "mistral", "deepset"] },
  { title: "Automation and control", color: "#ff9fc6", span: "span-6", slugs: ["copilot-studio", "microsoft-agent-365", "n8n", "dify"] },
  { title: "Personal assistants", span: "span-6", slugs: ["openclaw", "openbot", "openai-dots", "muse", "claude-duet"] },
  { title: "Coding agents, to use together", color: "#d9c8ff", span: "span-12", slugs: ["claude-code", "codex", "opencode"] },
];

/** The six shown on the home page, and the facts a reader wants first. */
export const FEATURED_RIVALS: readonly { slug: string; name: string; runsOn: string; licence: string; models: string; color: string; agent: AgentIndex }[] = [
  { slug: "chatgpt-enterprise", name: "ChatGPT Enterprise", runsOn: "OpenAI’s cloud", licence: "Proprietary", models: "OpenAI only", color: "#5fe0b4", agent: 0 },
  { slug: "claude-enterprise", name: "Claude Enterprise", runsOn: "Anthropic’s cloud", licence: "Proprietary", models: "Claude only", color: "#ffa767", agent: 1 },
  { slug: "copilot-studio", name: "Copilot Studio", runsOn: "Microsoft’s cloud", licence: "Proprietary", models: "GPT and Claude, others billed separately", color: "#bbd1ff", agent: 2 },
  { slug: "n8n", name: "n8n", runsOn: "Self-hosted or n8n Cloud", licence: "Sustainable Use License", models: "Many, including Ollama", color: "#ff9fc6", agent: 3 },
  { slug: "dify", name: "Dify", runsOn: "Self-hosted or Dify Cloud", licence: "Apache 2.0 with conditions", models: "Many, including Ollama", color: "#d9c8ff", agent: 4 },
  { slug: "mistral", name: "Mistral AI Studio", runsOn: "Cloud, serverless or self-hosted", licence: "Proprietary platform", models: "Mainly Mistral’s", color: "#ffc24b", agent: 0 },
];
