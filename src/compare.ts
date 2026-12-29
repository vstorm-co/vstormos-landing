/**
 * The comparison pages: how each is named and introduced. The facts live in two places:
 * comparison-guides.generated.ts, built from docs/about in the AgenticOS repository by
 * scripts/gen-comparisons.mjs, and comparison-notes.ts for products whose guide there is older.
 */
import { NOTES } from "@/comparison-notes";
import { DOCS } from "@/content";
import { COMPARISON_GUIDES } from "@/lib/comparison-guides.generated";

/** `them` has one line per product when a page compares AgenticOS with two. */
export type GlanceRow = { readonly area: string; readonly them: readonly string[]; readonly us: string };
/** A paragraph that starts with "• " is a list item. */
export type Point = { readonly title: string; readonly body: readonly string[] };
export type Question = { readonly q: string; readonly a: string };

export interface ComparisonGuide {
  /** When the vendor's pages were last read. */
  readonly checked: string | null;
  readonly glance: readonly GlanceRow[];
  readonly further: readonly Point[];
  /** When the other product is the better fit, said plainly. */
  readonly enough: readonly string[];
  readonly together: readonly string[];
  readonly trial: readonly string[];
  readonly faq: readonly Question[];
}

/** A real console capture from `public/screens`, described as it is. `crop`, in percent of the frame, leaves the sidebar out. */
export type Screen = { src: string; width: number; height: number; alt: string; caption: string; crop: { width: number; left: number } };

interface Entry {
  readonly slug: string;
  /** The product compared, as its vendor writes it. */
  readonly name: string;
  /** The page's `<title>`, before the site's " · AgenticOS" suffix. */
  readonly metaTitle: string;
  /** The meta description and card text; 160 characters at most. */
  readonly description: string;
  readonly lead: string;
  /** The full guide in the docs. */
  readonly guide: string;
  readonly screens: readonly [Screen, Screen];
}

export type Comparison = Entry & { readonly facts: ComparisonGuide };

const guide = (name: string) => `${DOCS}/about/${name}/`;

export const SCREENS = {
  approvals: {
    src: "/screens/approvals.webp",
    width: 1600,
    height: 1000,
    alt: "Activity lists approval decisions, their requesters and the time of each decision.",
    caption:
      "Approval requests and their recorded decisions stay in one place.",
    crop: { width: 118, left: -18 },
  },
  spend: {
    src: "/screens/spend.webp",
    width: 1600,
    height: 1000,
    alt: "The Spend tab of the Activity page: spend in the window, month to date, cost per run, the agent spending the most and a bar chart of spend per day.",
    caption: "What every agent spent, in your provider's currency, day by day.",
    crop: { width: 118, left: -18 },
  },
  builder: {
    src: "/screens/highlight-builder-test.webp",
    width: 2880,
    height: 1800,
    alt: "Finance Analyst instructions beside a test calculation on a sample invoice.",
    caption:
      "Check an invoice calculation beside the draft instructions before publishing.",
    crop: { width: 121, left: -21 },
  },
  subagents: {
    src: "/screens/highlight-subagents.webp",
    width: 2880,
    height: 1800,
    alt: "The Chief of Staff gathers pricing, payments and delivery information for an Aster renewal meeting.",
    caption: "Agents hand parts of a job to each other and write up one brief.",
    crop: { width: 131, left: -31 },
  },
  app: {
    src: "/screens/highlight-app.webp",
    width: 2880,
    height: 1800,
    alt: "An interactive quote calculator with seat count, monthly price and discount request.",
    caption:
      "A sales rep can adjust a quote and request a discount from one app.",
    crop: { width: 140, left: -20 },
  },
} as const satisfies Record<string, Screen>;

const ENTRIES: readonly Entry[] = [
  {
    slug: "chatgpt-enterprise",
    name: "ChatGPT Enterprise",
    metaTitle: "Self-hosted alternative to ChatGPT Enterprise",
    description: "ChatGPT Enterprise gives each employee OpenAI's assistant in OpenAI's cloud. AgenticOS runs your company's own agents on your servers, on any model.",
    lead: "ChatGPT Business and Enterprise give every employee OpenAI's assistant, plus workspace agents for shared tasks, in OpenAI's cloud. AgenticOS is for the agents your company owns: it runs on your infrastructure, uses the model you choose and answers on your website, in your chat tools and through your API.",
    guide: guide("chatgpt"),
    screens: [SCREENS.approvals, SCREENS.spend],
  },
  {
    slug: "claude-enterprise",
    name: "Claude Enterprise",
    metaTitle: "Self-hosted alternative to Claude Enterprise",
    description: "Claude Team and Enterprise give each employee Anthropic's assistant. AgenticOS runs your company's agents on your servers, on Claude or any other model.",
    lead: "Claude Team and Enterprise give each employee Anthropic's assistant: chat, Projects, Cowork, connectors and skills, on Claude models in Anthropic's cloud. AgenticOS builds agents for your organization rather than seats for your employees, and it can run them on Claude through the Anthropic API or Amazon Bedrock.",
    guide: guide("claude-apps"),
    screens: [SCREENS.approvals, SCREENS.builder],
  },
  {
    slug: "copilot-studio",
    name: "Copilot Studio",
    metaTitle: "Copilot Studio alternative you host yourself",
    description: "Copilot Studio builds agents in Microsoft's cloud, billed in credits. AgenticOS builds them on your servers, with any model and no fee of its own.",
    lead: "Microsoft Copilot Studio builds agents inside Power Platform, publishes them to Teams and Microsoft 365, and bills them in Copilot Credits. AgenticOS builds agents on your own infrastructure, with any model provider, and charges nothing of its own: you pay for the model.",
    guide: guide("copilot-studio"),
    screens: [SCREENS.spend, SCREENS.builder],
  },
  {
    slug: "n8n",
    name: "n8n",
    metaTitle: "n8n alternative for AI agents, under Apache-2.0",
    description: "Compare AgenticOS and n8n for workflows and AI agents: self-hosting, native agents in preview, knowledge, licensing and model-spend controls.",
    lead: "n8n combines a workflow canvas with AI Agent nodes and native agents in preview, including tools, skills, knowledge and schedules. AgenticOS also offers agents and workflows. Compare the operating model, licence, access controls and model-spend policies for the task you actually need.",
    guide: guide("n8n"),
    screens: [SCREENS.builder, SCREENS.subagents],
  },
  {
    slug: "dify",
    name: "Dify",
    metaTitle: "Dify alternative with a plain Apache-2.0 licence",
    description: "Dify is a visual LLM app builder whose licence limits multi-tenant use. AgenticOS is Apache-2.0, with SSO, budgets and an audit log in every deployment.",
    lead: "Dify builds LLM apps and workflows on a visual canvas, self-hosted or in Dify Cloud. AgenticOS builds agents from instructions, capabilities, knowledge and a budget, and ships the controls a company asks for in the open-source product.",
    guide: guide("dify"),
    screens: [SCREENS.builder, SCREENS.approvals],
  },
  {
    slug: "sauna",
    name: "Sauna",
    metaTitle: "Self-hosted alternative to Sauna",
    description: "Sauna is a proactive AI assistant per person, run in its cloud. AgenticOS runs your company's agents on your servers, with any model and per-agent budgets.",
    lead: "Sauna is a proactive AI assistant for each person: it reads the inbox, calendar, documents and tools you connect, remembers what it learns, and suggests or does work on your behalf. AgenticOS gives a company as many agents as it needs, each with its own instructions, model, tools, knowledge, budget and access rules, on infrastructure the company controls.",
    guide: guide("sauna"),
    screens: [SCREENS.subagents, SCREENS.app],
  },
  {
    slug: "muse",
    name: "Muse",
    metaTitle: "Muse alternative for companies",
    description: "Muse is Meta’s personal AI agent. AgenticOS gives a company its own agents, with roles, budgets and approvals, on its own server.",
    lead: "Muse is Meta’s personal agent. It has its own computer in Meta’s cloud, books and buys things for you, and keeps working after you close the app. AgenticOS is for agents a company owns together: shared, limited by a budget and run on your own server.",
    guide: guide("muse"),
    screens: [SCREENS.app, SCREENS.approvals],
  },
  {
    slug: "claude-duet",
    name: "Claude Duet",
    metaTitle: "Claude Duet alternative, also in Europe",
    description: "Claude Duet is a proactive personal agent on Claude, not offered in the EEA, UK or Switzerland. AgenticOS runs shared company agents wherever you deploy it.",
    lead: "Claude Duet is Anthropic’s proactive work agent. It prepares a morning brief, watches your apps and drafts work on its own cloud computer. AgenticOS does this kind of work for a whole team, on any model, wherever you run it.",
    guide: guide("claude-duet"),
    screens: [SCREENS.subagents, SCREENS.spend],
  },
  {
    slug: "grok-bot",
    name: "Grok Bot",
    metaTitle: "Grok Bot alternative on your own server",
    description: "Grok Bot gives you managed AI teammates on computers in the US. AgenticOS runs company agents on your own server, on any model, with a budget for each.",
    lead: "Grok Bot gives you managed AI teammates on cloud computers that keep running. AgenticOS gives a company the same kind of teammates on a server it controls, with a choice of models and a budget for each agent.",
    guide: guide("grok-bot"),
    screens: [SCREENS.spend, SCREENS.builder],
  },
  {
    slug: "openbot",
    name: "OpenBot",
    metaTitle: "OpenBot alternative for a whole company",
    description: "OpenBot runs AI teammates on your own computer. AgenticOS runs them on a server for the whole company, with budgets, roles, approvals and an audit log.",
    lead: "OpenBot puts Codex, Claude Code, Gemini and Grok side by side in one desktop workspace on your computer. AgenticOS runs agents on a server, so they keep working when your laptop is closed, and gives each one an owner, a budget and rules.",
    guide: guide("openbot"),
    screens: [SCREENS.subagents, SCREENS.approvals],
  },
  {
    slug: "openai-dots",
    name: "OpenAI dots",
    metaTitle: "OpenAI dots alternative you host yourself",
    description: "OpenAI dots are always-on personal agents in ChatGPT. AgenticOS gives a company its own agents, on any model, on its own server.",
    lead: "A dot is an always-on personal agent in ChatGPT, with its own computer in OpenAI’s cloud. Each member of a workspace can create one. AgenticOS gives the company as many shared agents as it needs, on any model and on its own server.",
    guide: guide("openai-dots"),
    screens: [SCREENS.spend, SCREENS.approvals],
  },
  {
    slug: "kortix",
    name: "Kortix",
    metaTitle: "Kortix CompanyOS alternative under Apache-2.0",
    description: "Kortix CompanyOS moved to the Elastic License 2.0 and runs agent sessions in its cloud. AgenticOS is Apache-2.0 and runs every part on your servers.",
    lead: "Kortix CompanyOS describes a company as a git repository of agents, skills and connectors. AgenticOS describes itself in almost the same words, as a layer for a company's agents. The difference is in two places a legal or IT review checks first: the licence, and where agent sessions actually run.",
    guide: guide("kortix"),
    screens: [SCREENS.spend, SCREENS.approvals],
  },
  {
    slug: "lobehub",
    name: "LobeHub",
    metaTitle: "LobeHub alternative for governed team agents",
    description: "LobeHub puts agents in team chats under a licence with commercial conditions. AgenticOS is Apache-2.0, with budgets, approvals and Teams, email and phone.",
    lead: "LobeHub calls its product super-agents on your team: agents that join the chat tools a team already uses, with 90+ model providers, MCP, memory and a skill market. AgenticOS makes the same promise of agents in the team's channels. The differences are the licence, the governance around each agent and how many organizations one deployment serves.",
    guide: guide("lobehub"),
    screens: [SCREENS.subagents, SCREENS.approvals],
  },
  {
    slug: "onyx",
    name: "Onyx",
    metaTitle: "Onyx alternative: governed agents, not only search",
    description: "Onyx is strong company search with agents; its enterprise controls sit in ee directories. AgenticOS gives every agent a budget, approvals and an audit log.",
    lead: "Onyx is an open-source AI platform built around company search: chat with any model over 40+ connectors, with agents, MCP and bots in Slack and Discord. AgenticOS starts from the agent, which has an owner, versions, a budget and approvals and answers in many channels.",
    guide: guide("onyx"),
    screens: [SCREENS.builder, SCREENS.approvals],
  },
  {
    slug: "open-webui-librechat",
    name: "Open WebUI and LibreChat",
    metaTitle: "Open WebUI and LibreChat alternative for company agents",
    description: "Open WebUI and LibreChat give people a self-hosted chat. AgenticOS gives the company agents with owners, budgets, approvals and channels beyond the chat window.",
    lead: "Open WebUI and LibreChat are the self-hosted chat interfaces IT usually deploys first, so people stop pasting company data into personal AI accounts. AgenticOS answers a different question: which agents does the company own, who is responsible for them and what may they spend.",
    guide: guide("open-webui-librechat"),
    screens: [SCREENS.builder, SCREENS.spend],
  },
  {
    slug: "agno",
    name: "Agno AgentOS",
    metaTitle: "AgenticOS vs Agno AgentOS: different products",
    description: "AgenticOS and Agno AgentOS share a similar name, not code. Compare a Python framework with a hosted control plane with an Apache-2.0 platform for companies.",
    lead: "Agno is a Python agent framework with a runtime called AgentOS and a control plane sold as a service. AgenticOS, by Vstorm, is a complete application for a company's agents: a browser console for business teams, governance and channels, all under Apache-2.0 on your servers.",
    guide: guide("agno"),
    screens: [SCREENS.builder, SCREENS.subagents],
  },
  {
    slug: "openagents",
    name: "OpenAgents",
    metaTitle: "OpenAgents alternative: build and govern your agents",
    description: "OpenAgents coordinates agents built elsewhere in a shared workspace. AgenticOS builds and governs the company's own agents, with budgets, audit and sign-in.",
    lead: "OpenAgents calls itself a collaboration OS for people and AI agents: shared threads, a browser, issues and routines, with around 27 agent runtimes such as Claude Code, Codex and Cursor plugged in. Both products are Apache-2.0, self-hosted and have desktop and phone apps. OpenAgents coordinates agents built elsewhere; AgenticOS builds, runs and governs the company's own.",
    guide: guide("openagents"),
    screens: [SCREENS.subagents, SCREENS.approvals],
  },
  {
    slug: "openhuman",
    name: "OpenHuman",
    metaTitle: "OpenHuman alternative for a whole organization",
    description: "OpenHuman is a fast GPL-3.0 agent harness for one person. AgenticOS is an Apache-2.0 platform for many agents with owners, roles, budgets and an audit log.",
    lead: "OpenHuman presents itself as the fastest and cheapest open-source agent harness, a Rust desktop app with memory, voice, desktop control, workflow graphs, 14 channels and 26 providers plus local models. AgenticOS is built for an organization rather than one person.",
    guide: guide("openhuman"),
    screens: [SCREENS.spend, SCREENS.subagents],
  },
  {
    slug: "diy-stack",
    name: "DIY stack",
    metaTitle: "AgenticOS vs a DIY stack of Open WebUI, LiteLLM and n8n",
    description: "Open WebUI, LiteLLM, Langfuse, n8n and Keycloak assembled by IT, or one Apache-2.0 application with budgets per agent, approvals and one audit log.",
    lead: "Many IT teams build company AI from well-known open-source parts: a chat interface, LiteLLM as a gateway with key budgets, Langfuse for traces, n8n for workflows and Keycloak for single sign-on. Every part is mature. AgenticOS integrates the same jobs in one application.",
    guide: guide("diy-stack"),
    screens: [SCREENS.spend, SCREENS.builder],
  },
  {
    slug: "langdock",
    name: "Langdock",
    metaTitle: "Langdock alternative without a seat fee",
    description: "Langdock is a German per-seat AI platform with strong governance. AgenticOS runs agents on your servers under Apache-2.0, with no seat fee.",
    lead: "Langdock is the most complete governance offering among European SaaS products: SAML and SCIM on every plan, custom roles, monthly limits per agent, approvals in workflows and agent evaluations, hosted on Azure in the EU. AgenticOS covers much of the same as open source on your own servers, and still lacks SAML and SCIM.",
    guide: guide("langdock"),
    screens: [SCREENS.spend, SCREENS.approvals],
  },
  {
    slug: "dust",
    name: "Dust",
    metaTitle: "Dust alternative you host yourself",
    description: "Dust runs company agents in its own cloud, priced per seat. AgenticOS runs them on your servers under Apache-2.0, with a budget on every agent.",
    lead: "Dust calls itself a multiplayer operating system for enterprise AI: agents on company data, MCP as client and server, and agents in Slack, Teams, email and Zendesk. It is a hosted service in a US or EU region. AgenticOS offers agents for the same buyer on infrastructure you run.",
    guide: guide("dust"),
    screens: [SCREENS.builder, SCREENS.spend],
  },
  {
    slug: "mistral",
    name: "Mistral AI Studio",
    metaTitle: "Mistral AI Studio alternative with any model",
    description: "Mistral pairs its models with its platform. AgenticOS is an Apache-2.0 platform that runs Mistral and 27 other providers, on your own servers.",
    lead: "Mistral sells models and platform together: Le Chat Enterprise, no-code agents and AI Studio, in the cloud, serverless or self-hosted, under a strong European brand. AgenticOS adds another kind of sovereignty: the platform is open source and the choice of model stays yours, Mistral's included.",
    guide: guide("mistral"),
    screens: [SCREENS.builder, SCREENS.subagents],
  },
  {
    slug: "deepset",
    name: "deepset",
    metaTitle: "deepset alternative: open source all the way up",
    description: "deepset's Haystack Enterprise Platform is sovereign AI with EU public-sector references. AgenticOS is an open platform whose whole application is Apache-2.0.",
    lead: "deepset's Haystack Enterprise Platform calls itself the platform for sovereign AI. It runs in the cloud, self-hosted, air-gapped and on STACKIT, and powers AI@EC, the European Commission's AI platform. In AgenticOS the whole application, not only the framework, is Apache-2.0, and agents reach employees in their own channels.",
    guide: guide("deepset"),
    screens: [SCREENS.approvals, SCREENS.builder],
  },
  {
    slug: "slack-agents",
    name: "Claude Tag / Slackbot",
    metaTitle: "AgenticOS vs Claude Tag and Slackbot",
    description: "Claude Tag and Slackbot put one vendor's agent in Slack. AgenticOS puts company agents in Slack, Teams, email and the phone, with any model, on your servers.",
    lead: "Claude Tag puts Anthropic's Claude in Slack channels as a shared team member, with spend limits per organization and channel. Slackbot became a personal agent that routes work to Agentforce and other agents. Both install in a click. AgenticOS puts the company's own agents in Slack too, and in Teams, email, SMS and the phone at the same time.",
    guide: guide("slack-agents"),
    screens: [SCREENS.approvals, SCREENS.spend],
  },
  {
    slug: "gemini-enterprise",
    name: "Gemini Enterprise",
    metaTitle: "Gemini Enterprise alternative you host yourself",
    description: "Gemini Enterprise gives employees Google's assistant and agents in Google Cloud. AgenticOS runs your company's own agents on your servers, on any model.",
    lead: "Google Gemini Enterprise, formerly Agentspace, gives employees an assistant, search across Google Workspace and Microsoft 365, and a no-code Workflow Builder, all in Google Cloud. AgenticOS gives your organization agents it owns. They run on your infrastructure, on any model, and answer customers and systems as well as employees.",
    guide: guide("gemini-enterprise"),
    screens: [SCREENS.spend, SCREENS.subagents],
  },
  {
    slug: "microsoft-agent-365",
    name: "Microsoft Agent 365",
    metaTitle: "Microsoft Agent 365 alternative you host yourself",
    description: "Agent 365 is Microsoft's control plane for agents built elsewhere. AgenticOS builds, runs and governs them in one place, on your own servers.",
    lead: "Microsoft Agent 365 watches over a company's agents: Microsoft's own, those built in Copilot Studio and some from other vendors. AgenticOS is where agents are both built and governed, with the builder, the permissions, the budgets and the audit log in one self-hosted application.",
    guide: guide("microsoft-agent-365"),
    screens: [SCREENS.approvals, SCREENS.builder],
  },
  {
    slug: "viktor",
    name: "Viktor",
    metaTitle: "Viktor alternative: many AI teammates, self-hosted",
    description: "Viktor is one AI teammate per Slack or Teams workspace, billed in credits. AgenticOS runs as many agents as you need, each with its own budget and access.",
    lead: "Viktor sells one AI teammate per Slack or Microsoft Teams workspace, run in its cloud and billed in credits. AgenticOS gives you as many agents as you need, each with its own instructions, model, tools, knowledge, budget and access rules, on infrastructure you control.",
    guide: guide("viktor"),
    screens: [SCREENS.subagents, SCREENS.spend],
  },
  {
    slug: "claude-code",
    name: "Claude Code",
    metaTitle: "AgenticOS vs Claude Code: use both",
    description: "Claude Code is a coding agent for developers. AgenticOS runs agents for the whole company, and can hand coding work to Claude Code. See when to use which.",
    lead: "Claude Code is Anthropic's coding agent: it reads a repository, edits files and runs commands for a developer. AgenticOS is for the agents everyone else uses, such as an HR policy agent or a support widget. Many engineering teams want both, and an AgenticOS agent can hand coding work to Claude Code.",
    guide: guide("claude-code"),
    screens: [SCREENS.builder, SCREENS.app],
  },
  {
    slug: "codex",
    name: "OpenAI Codex",
    metaTitle: "AgenticOS vs OpenAI Codex: use both",
    description: "Codex is OpenAI's coding agent for developers. AgenticOS runs governed agents for the whole company, and can hand coding work to Codex. Compare the two.",
    lead: "OpenAI Codex is a software engineering agent for developers changing code. AgenticOS is for the agents a whole organization uses, set up by business teams in a browser and governed on the server. An AgenticOS agent can hand coding work to Codex.",
    guide: guide("codex"),
    screens: [SCREENS.builder, SCREENS.approvals],
  },
  {
    slug: "opencode",
    name: "OpenCode",
    metaTitle: "AgenticOS vs OpenCode: company agents or coding",
    description: "OpenCode is an MIT coding agent for one developer. AgenticOS is an Apache-2.0 platform for a company's agents, with roles, budgets and an audit log.",
    lead: "OpenCode is an open-source coding agent for a developer who wants their own agent in their own repository. AgenticOS is open source too, and it is built for a different job: many agents and many people in one governed deployment.",
    guide: guide("opencode"),
    screens: [SCREENS.approvals, SCREENS.builder],
  },
  {
    slug: "openclaw",
    name: "OpenClaw",
    metaTitle: "OpenClaw alternative for a whole company",
    description: "OpenClaw is an open-source personal agent. AgenticOS runs many agents for a company's teams, built in a browser, with roles, budgets and an audit log.",
    lead: "OpenClaw is an open-source personal agent: one assistant on your own machine or server, with skills written by its community. NVIDIA's NemoClaw hardens it for companies. AgenticOS starts from the company: many agents for many teams, built in a browser, with permissions, budgets, approvals and an audit log.",
    guide: guide("openclaw"),
    screens: [SCREENS.subagents, SCREENS.approvals],
  },
];

export const comparisons: readonly Comparison[] = ENTRIES.map((entry) => {
  const facts = NOTES[entry.slug] ?? COMPARISON_GUIDES[entry.slug];
  if (facts === undefined) throw new Error(`The comparison "${entry.slug}" has no facts`);
  return { ...entry, facts };
});

export function findComparison(slug: string): Comparison | undefined {
  return comparisons.find((item) => item.slug === slug);
}
