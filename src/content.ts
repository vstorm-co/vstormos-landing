// Product statements checked against AgenticOS v1.95.0 (27 November 2026); the hero models, `whatsNew`,
// the channel list and RELEASE against v1.120.0 (10 December 2026).
// The MCP count is the gallery's number and nothing else.
import type { LogoName } from "@/components/brand-icon";
import { asset } from "@/lib/site";

/** The product release the page describes; update it with the figures below at each release. */
export const RELEASE = "1.120.0";

export const DOCS = "https://vstorm-co.github.io/agenticos";
export const REPO = "https://github.com/vstorm-co/agenticos";

export const links = {
  repo: REPO,
  docs: `${DOCS}/`,
  deck: `${DOCS}/presentation/`,
  tour: `${DOCS}/presentation/tour/`,
  install: `${DOCS}/install/`,
  firstAgent: `${DOCS}/howto/first-document-agent/`,
  useCases: `${DOCS}/use-cases/`,
  security: `${DOCS}/security/`,
  dataProtection: `${DOCS}/data-protection/`,
  comparison: `${DOCS}/about/comparison/`,
  capabilities: `${DOCS}/reference/capabilities/`,
  mcp: `${DOCS}/mcp/`,
  channels: `${DOCS}/channels/`,
  governance: `${DOCS}/governance/`,
  permissions: `${DOCS}/permissions/`,
  models: `${DOCS}/models/`,
  subscriptionAccounts: `${DOCS}/models/#subscription-accounts`,
  desktopCodingAgents: `${DOCS}/desktop/#coding-agents-on-this-computer`,
  releaseNotes: `${DOCS}/release-notes/`,
  contributing: `${DOCS}/help/`,
  addCapability: `${DOCS}/howto/add-capability/`,
  architecture: `${DOCS}/architecture/`,
  api: `${DOCS}/api/`,
  projects: `${DOCS}/projects/`,
  codingAgent: `${DOCS}/reference/capabilities/#coding-agent`,
  visuals: `${DOCS}/reference/capabilities/#visuals`,
  workflows: `${DOCS}/workflows/`,
  tables: `${DOCS}/virtual-tables/`,
  voice: `${DOCS}/voice/`,
  desktop: `${DOCS}/desktop/`,
  mobile: `${DOCS}/mobile/`,
  appStore: "https://apps.apple.com/app/agenticos-by-vstorm/id6841941462",
  deploy: `${DOCS}/deploy/`,
  downloads: `${REPO}/releases/latest`,
  securityPolicy: `${REPO}/blob/main/SECURITY.md`,
  licence: `${REPO}/blob/main/LICENSE`,
  discussions: `${REPO}/discussions`,
  vstorm: "https://vstorm.co",
  oss: "https://oss.vstorm.co/",
  pydanticAi: "https://ai.pydantic.dev",
} as const;

export const installCommand =
  "curl -fsSL https://raw.githubusercontent.com/vstorm-co/agenticos/main/scripts/quickstart.sh | bash";

export const nav = [
  { label: "Product", href: asset("/product/") },
  { label: "Subscriptions", href: asset("/subscriptions/") },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Security", href: "#control" },
  { label: "Developers", href: asset("/developers/") },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: links.docs },
] as const;

/** Keys of `PROVIDER_GLYPHS`; a missing one fails the build in `providerGlyph`. */
export const heroModels: readonly { name: string; provider: string }[] = [
  { name: "Claude Code", provider: "anthropic" },
  { name: "ChatGPT Codex", provider: "openai" },
  { name: "GitHub Copilot", provider: "github" },
  { name: "Kimi Code", provider: "moonshotai" },
  { name: "Gemini", provider: "google" },
  { name: "Grok", provider: "xai" },
  { name: "Z.AI", provider: "zai" },
  { name: "Mistral", provider: "mistral" },
  { name: "DeepSeek", provider: "deepseek" },
  { name: "Bedrock", provider: "bedrock" },
  { name: "Ollama", provider: "ollama" },
];

/** Shipped between v1.112.0 and v1.120.0 (7–10 December 2026), each from that release's CHANGELOG entry. */
export const whatsNew: readonly { title: string; body: string; version: string }[] = [
  { title: "Several agents in one chat", body: "Type @ to bring another agent in. Each answers with its own instructions, tools and memory.", version: "1.114" },
  { title: "Who’s waiting on you", body: "The chat sidebar shows which agent is working, which waits for your approval and which stopped.", version: "1.114" },
  { title: "Answers that draw", body: "Diagrams, formulas, contract redlines and tables you sort by the header, right in the chat.", version: "1.114" },
  { title: "Check a PDF before it’s indexed", body: "Each page beside the text the agent will read. Scans can go through a vision model you choose.", version: "1.115–1.120" },
  { title: "Workflows that wait for people", body: "A waiting step tells the person where they chose to hear it; a failed test run continues from the failed step.", version: "1.117–1.120" },
  { title: "WhatsApp and Google Chat", body: "A published agent answers on a WhatsApp Business number and in Google Chat.", version: "1.110–1.112" },
];

/** Early teams, described without their names until they agree to be named. */
export const pilots = [
  {
    sector: "Manufacturing · Austria",
    body: "An industrial group is piloting it across its companies, with each company’s data kept apart.",
  },
  {
    sector: "Engineering · Norway",
    body: "A consultancy runs it on its own servers, for its own team and for a client.",
  },
  {
    sector: "Marketing",
    body: "An agency is planning its client work around a team of agents built on it.",
  },
] as const;

export const figures = [
  {
    value: "39",
    art: "tool_search",
    label: "built-in capabilities, switched on per agent",
  },
  {
    value: "40+",
    art: "thinking",
    label: "model providers: hosted, your own subscription or local",
  },
  {
    value: "Web + apps",
    art: "media",
    label: "chat, desktop, phone calls, chat apps and API",
  },
  { value: "4,700+", art: "web_research", label: "MCP servers in the gallery" },
] as const;

export interface Showcase {
  id: string;
  tab: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  icon: "users" | "globe" | "flask" | "layout";
  /** A capture from the console's phone layout, shown instead of `image` on narrow screens. */
  more: { label: string; href: string };
}

export const showcase: readonly Showcase[] = [
  {
    id: "team",
    tab: "Agents as a team",
    title: "Agents that work as a team",
    body: "A lead agent hands parts of a task to colleagues and writes up what they found. You see who it asked, and what each one said.",
    image: "/screens/highlight-subagents.webp",
    alt: "A Chief of Staff agent’s pricing review brief, written from what Sales Researcher and Finance Analyst answered: Ramp and Bill.com pricing in dollars and three bullets for the meeting",
    width: 2400,
    height: 1500,
    icon: "users",
    more: {
      label: "How subagents work",
      href: `${DOCS}/reference/capabilities/`,
    },
  },
  {
    id: "browser",
    tab: "A real browser",
    title: "A real browser, right in the chat",
    body: "Watch it click through sites, take over when a sign-in needs you, and point at a spot to comment.",
    image: "/screens/highlight-browser.webp",
    alt: "The Sales Researcher’s recorded browser navigation steps and sourced answer about Ramp pricing",
    width: 3200,
    height: 2000,
    icon: "globe",
    more: {
      label: "The browser capability",
      href: `${DOCS}/reference/capabilities/`,
    },
  },
  {
    id: "builder",
    tab: "Build and test",
    title: "Build, equip and test in one window",
    body: "Switch tools on from illustrated cards, then give the draft a real job in the test chat beside them, before anyone else sees the agent.",
    image: "/screens/highlight-builder-test.webp",
    alt: "The Finance Analyst’s capability cards beside the draft test panel, with starter questions before a test is sent",
    width: 2400,
    height: 1500,
    icon: "flask",
    more: { label: "Build your first agent", href: `${DOCS}/first-agent/` },
  },
  {
    id: "apps",
    tab: "Apps",
    title: "Apps, not just answers",
    body: "Keep useful tools as Apps with stable links and versions. Northline combines a supplier map, delivery exceptions and assembly windows; its delay simulation uses fictional data without an ERP or carrier connection.",
    image: "/screens/highlight-app.webp",
    alt: "Northline supply and production App with a European supplier map, delivery exceptions and assembly windows",
    width: 2400,
    height: 1500,
    icon: "layout",
    more: { label: "Share an app", href: `${DOCS}/artifacts/` },
  },
  {
    id: "workflows",
    tab: "Workflows",
    title: "From a lead to a reviewed handoff",
    body: "Connect agents, MCP tools, data steps and approvals on one canvas. The 30-step sales example is an illustrative draft with placeholder connections, not a running CRM integration.",
    image: "/screens/highlight-workflows.webp",
    alt: "A 30-step draft sales workflow with Google Workspace, Microsoft 365, HubSpot, Salesforce, Notion, Slack and human approvals; connections are demo placeholders",
    width: 2400,
    height: 1500,
    icon: "layout",
    more: { label: "Explore Workflows", href: `${DOCS}/workflows/` },
  },
  {
    id: "tables",
    tab: "Tables",
    title: "Give the work a shared structure",
    body: "Typed records give people, agents and workflows somewhere to read and write structured work. This fictional pipeline shows stages, fit scores and next actions, with table and kanban views.",
    image: "/screens/highlight-tables.webp",
    alt: "The complete AgenticOS window showing a fictional sales pipeline as a Kanban board",
    width: 2400,
    height: 1500,
    icon: "layout",
    more: { label: "Explore Virtual Tables", href: `${DOCS}/virtual-tables/` },
  },
];

/** The six groups cover the 39 capabilities a person can switch on in v1.95.0 (the registry's selectable ones). `art` keys the console's dioramas. */
export const capabilityGroups = [
  {
    art: "knowledge",
    title: "Knowledge and memory",
    body: "Answers from your documents with citations, shared project files, and what the agent should remember.",
    names: [
      "Knowledge search",
      "Skills",
      "Context",
      "Memory",
      "Past conversations",
      "Projects",
    ],
  },
  {
    art: "browser_use",
    title: "Web",
    body: "Search, read pages, or drive a real browser you can take over at a sign-in.",
    names: ["Web search", "Read web pages", "Web browser", "Computer use"],
  },
  {
    art: "sandbox",
    title: "Files, code and output",
    body: "Its own computer with files and a shell, Claude Code, Codex or another installed coding agent for software work, and drawings and pages people can open.",
    names: [
      "Calculations",
      "Sandbox",
      "Virtual terminal",
      "Coding agent",
      "Other installed agents",
      "Charts",
      "Visuals",
      "Image generation",
      "Text to speech",
      "Video generation",
      "Watch a command",
      "Workflows",
      "Apps",
    ],
  },
  {
    art: "subagents",
    title: "Reasoning and teamwork",
    body: "Plan, think, hand parts of a job to other agents, keep work going in the background and ask you when it is unsure.",
    names: [
      "Subagents",
      "Planning",
      "Thinking",
      "Work while tools run",
      "Background topics",
      "Tool search",
      "Date and time",
      "Instruction reminders",
      "Ask the user",
      "Follow-ups",
      "Drafts",
    ],
  },
  {
    art: "guardrails",
    title: "Safety and limits",
    body: "Redact secrets and personal data, and keep long runs inside their limits.",
    names: [
      "Guardrails",
      "Long conversations",
      "Media offload",
      "Tool output limits",
    ],
  },
  {
    art: "channel_tools",
    title: "Channels and calls",
    body: "Agents answer in Slack, Teams, WhatsApp, Google Chat, Discord, Telegram, Mattermost, Matrix, SMS, email and iMessage, and can call an opted-in person on the phone. Channel tools and account linking depend on the integration.",
    names: ["Telephone calls"],
  },
] as const;

export const surfaces = [
  "Web chat",
  "Website widget",
  "Hosted page",
  "HTTP API",
  "WebSocket",
  "Slack",
  "Mattermost",
  "Telegram",
  "Microsoft Teams",
  "WhatsApp",
  "Google Chat",
  "Discord",
  "Matrix",
  "SMS",
  "Email",
  "iMessage",
  "Phone calls",
] as const;

export const connections = [
  {
    title: "Google",
    body: "Drive folders, Docs and Sheets synced into knowledge bases, a new Gmail message as a trigger, Analytics and Ads reports.",
    brands: [
      "gdrive",
      "gdocs",
      "gsheets",
      "gmail",
      "ganalytics",
    ] satisfies LogoName[],
  },
  {
    title: "Microsoft 365",
    body: "SharePoint and OneDrive synced as documents, and Outlook, Teams and Calendar through Microsoft's own servers.",
    brands: ["microsoft", "onedrive", "teams"] satisfies LogoName[],
  },
  {
    title: "Notion, Atlassian and project tools",
    body: "Notion pages, Jira and Confluence, Linear, Asana and GitHub, each person through their own account.",
    brands: [
      "notion",
      "jira",
      "confluence",
      "linear",
      "asana",
      "github",
    ] satisfies LogoName[],
  },
  {
    title: "Sales, support and commerce",
    body: "HubSpot, Pipedrive, Intercom, Stripe and Shopify. Set any tool that writes to wait for a person.",
    brands: ["hubspot", "intercom", "stripe", "shopify"] satisfies LogoName[],
  },
] as const;

export const logoCloud: readonly LogoName[] = [
  "notion",
  "gdrive",
  "slack",
  "microsoft",
  "hubspot",
  "github",
  "gmail",
  "teams",
  "jira",
  "intercom",
  "figma",
  "linear",
  "gsheets",
  "onedrive",
  "confluence",
  "stripe",
  "shopify",
  "airtable",
];

export const controls = [
  {
    art: "channel_tools",
    title: "Roles and groups",
    body: "Roles define what people may do; groups define who you share with. Company sign-in through OIDC, LDAP or Kerberos.",
  },
  {
    art: "clock",
    title: "Budgets",
    body: "Monthly budgets per agent and organization, checked before each model request.",
  },
  {
    art: "ask_user",
    title: "Approvals",
    body: "Sensitive tools wait for a person. Every decision is recorded with who made it.",
  },
  {
    art: "conversation_search",
    title: "Audit log",
    body: "Hash-chained per organization, verifiable and exportable.",
  },
  {
    art: "guardrails",
    title: "Vault",
    body: "Envelope-encrypted credentials with a data key per secret. Values are never shown again.",
  },
  {
    art: "sandbox",
    title: "Sandboxes",
    body: "Code runs in isolated containers with no network unless needed, and CPU, process and time limits.",
  },
] as const;

export const comparison = [
  {
    name: "AgenticOS",
    where: "Your infrastructure",
    source: "Apache-2.0",
    models: "40+ providers, your team’s own subscriptions or local models",
    own: true,
  },
  {
    name: "ChatGPT Enterprise",
    where: "OpenAI’s cloud",
    source: "Proprietary",
    models: "OpenAI only",
    own: false,
  },
  {
    name: "Copilot Studio",
    where: "Microsoft’s cloud",
    source: "Proprietary",
    models: "OpenAI and Anthropic models, plus Azure Foundry",
    own: false,
  },
  {
    name: "Dify",
    where: "Self-hosted or Dify Cloud",
    source: "Apache 2.0 with conditions",
    models: "Many, including Ollama",
    own: false,
  },
  {
    name: "n8n",
    where: "Self-hosted or n8n Cloud",
    source: "Sustainable Use License",
    models: "Many, including Ollama",
    own: false,
  },
] as const;

/** How a person brings a plan they already pay for (AgenticOS 1.95: docs/models.md, docs/desktop.md). */
export const subscriptionRoutes: readonly {
  id: "sign-in" | "plan-keys" | "desktop";
  title: string;
  body: string;
  plans: readonly { name: string; logo?: LogoName }[];
}[] = [
  {
    id: "sign-in",
    title: "Sign in from the console",
    body: "Connect a personal account under Settings, or straight from the model picker. The person's agents then run on that plan, with no API key.",
    plans: [
      { name: "Claude (Pro, Max)", logo: "claude" },
      { name: "ChatGPT (Codex)", logo: "openai" },
      { name: "Google Antigravity", logo: "antigravity" },
      { name: "GitHub Copilot", logo: "copilot" },
      { name: "Grok", logo: "grok" },
      { name: "Kimi Code", logo: "kimi" },
      { name: "Devin", logo: "devin" },
      { name: "Meta AI", logo: "meta" },
    ],
  },
  {
    id: "plan-keys",
    title: "Add a plan key",
    body: "Coding plans that issue their own key work like any model provider, with the model list from that key.",
    plans: [
      { name: "OpenCode Go", logo: "opencode" },
      { name: "Kimi Code", logo: "kimi" },
      { name: "Z.AI GLM Coding Plan" },
      { name: "Alibaba Coding Plan", logo: "alibaba" },
      { name: "Ollama Cloud", logo: "ollama" },
      { name: "MiniMax", logo: "minimax" },
    ],
  },
  {
    id: "desktop",
    title: "Hand work to your coding agent",
    body: "In the desktop app, a chat can pass software work to the coding agent you already use, with its own sign-in, in a folder you approve.",
    plans: [
      { name: "Claude Code", logo: "claudecode" },
      { name: "Codex", logo: "codex" },
      { name: "OpenCode", logo: "opencode" },
      { name: "Cursor", logo: "cursor" },
      { name: "Cline", logo: "cline" },
      { name: "Gemini through Antigravity", logo: "gemini" },
      { name: "Kimi Code", logo: "kimi" },
      { name: "Qwen", logo: "qwen" },
      { name: "Devin", logo: "devin" },
      { name: "Mistral Vibe", logo: "mistral" },
      { name: "Grok Build", logo: "grok" },
    ],
  },
] as const;

/** What sits beside personal plans, so the subscription angle never stands alone. */
export const companyModels = {
  title: "For the whole company",
  body: "Shared agents, schedules, workflows and your website run on company keys from 40+ providers, your Azure, Bedrock or Vertex contract, or open models through Ollama and vLLM on your own hardware.",
} as const;

export const subscriptionTerms =
  "A subscription stays personal: a chat uses the signed-in person’s accounts and nobody else’s. Schedules, workflows, API calls and website visitors have no person behind them, so they run on company keys or your own models. Providers set their own terms for using a plan outside their apps; check them before relying on one.";

export const setups = [
  {
    title: "Self-hosted, with hosted models",
    body: "AgenticOS, documents, vectors and logs run on your servers. Models come from a provider under your own contract and keys, including Azure, Bedrock and Vertex.",
    tags: ["Your servers", "Your contract", "Your keys"],
  },
  {
    title: "Fully local",
    body: "The same layer with open models through Ollama or vLLM on your hardware, local embeddings and local document parsers. Your prompts and documents stay on your network, and you can switch off the only outbound report.",
    tags: ["Ollama", "vLLM", "Local parsers"],
  },
] as const;

export const faq = [
  {
    q: "Does AgenticOS have a desktop app?",
    a: "Yes. GitHub releases provide installers for macOS, Windows and Linux. Connect the app to your organization's HTTPS deployment or create a local Docker instance. Desktop adds Quick Ask, approved local files and computer access, and local Claude Code or Codex. macOS builds are signed with Vstorm's Developer ID and notarized by Apple.",
  },
  {
    q: "Can I use AgenticOS on iPhone or Android?",
    a: "Yes. The iPhone app is on the App Store: sign in to your company's deployment and keep chats, approvals and notifications with you, with biometrics, widgets and native notifications. On Android, use the deployment's mobile browser console, which can be added to the home screen; the native Android app is not on Google Play yet.",
  },
  {
    q: "Is AgenticOS free for commercial use?",
    a: "Yes. It is licensed under Apache-2.0, which allows commercial use, modification and private deployment. You pay for the infrastructure you run it on and for the model providers and services you choose.",
  },
  {
    q: "Is AgenticOS a product or a service?",
    a: "Both. It is an open-source product you can install and run yourself, and Vstorm tailors it to your processes, data and integrations when you want help. Either way the code, the data and the infrastructure stay yours.",
  },
  {
    q: "Can Vstorm roll it out for us, and what does that cost?",
    a: "Yes. Vstorm, the team that builds AgenticOS, maps your processes, builds the agents inside your environment and hands the system over to your team, or maintains it for you. You pay for implementation and tailoring: no subscription, no seat count and no long-term commitment. A first call is 15 or 30 minutes and free of charge.",
  },
  {
    q: "Do we need engineers to use it?",
    a: "Not to build agents: instructions, tools and knowledge are set up in the browser by the people who know the work. You need someone to operate the deployment, and engineers only when you want a capability that does not exist yet, which they add in typed Python.",
  },
  {
    q: "Can several people work with the same agents at once?",
    a: "Yes. A project gives a team the same files, instructions and sandbox, and its chats are shared: everyone sees who is in the room, watches an agent's answer as it is written, replies to any message and brings in another agent, tool or document with an @. Each message carries its author's name, and each person keeps their own permissions.",
  },
  {
    q: "Can it use the AI subscriptions we already pay for?",
    a: "Yes. Each person can sign in from the console with Claude (Pro or Max), ChatGPT through Codex, Google Antigravity, GitHub Copilot, Grok, Kimi Code, Devin or Meta AI, or add a plan key such as OpenCode Go, Kimi Code or the Z.AI GLM Coding Plan, and run agents on that plan with no metered API key. In the desktop app, local coding agents such as Claude Code, Codex, OpenCode or Cursor keep their own sign-in. A subscription stays personal: schedules, workflows, API calls and website visitors have no person behind them, so they run on company keys or your own models through Ollama or vLLM. Providers set their own terms for using a plan outside their apps; check them before relying on one.",
  },
  {
    q: "How do we move people off personal AI accounts?",
    a: "Give them a better place to do the same work. In AgenticOS each person can connect the Claude, ChatGPT or other plan they already use, while their agents, files and conversations live in the company's deployment, under company sign-in, roles, budgets and an audit log. Shared agents, their skills and their knowledge belong to the company, so what people teach them stays when someone leaves. That is how shadow AI becomes AI the company can see and govern.",
  },
  {
    q: "Can it run with local models only?",
    a: "Yes. Configure Ollama, LiteLLM or an OpenAI-compatible server such as vLLM or LM Studio, use local embedding models through Ollama, and parse documents with PyMuPDF or LiteParse. Check each destination you configure: self-hosting the console alone does not make every model, parser or tool local.",
  },
  {
    q: "How does it keep agents under control?",
    a: "Monthly budgets per agent and per organization are checked before each model request. Sensitive tools wait for a person’s approval. Optional guardrails redact secrets and personal data, and every run is recorded with its agent version, tools, tokens and cost.",
  },
  {
    q: "Which sign-in methods and roles does it support?",
    a: "Email and password with magic links, Google, OIDC single sign-on (Entra ID, Okta, Keycloak, Auth0, Authentik), LDAP and Kerberos. Six built-in roles combine with department groups and per-resource sharing. MFA comes from your identity provider; there is no native MFA, SAML or SCIM yet.",
  },
  {
    q: "How is it different from ChatGPT Enterprise, Copilot Studio or n8n?",
    a: "AgenticOS runs on your infrastructure with any of 40+ model providers or your team’s own subscriptions, and has no seat or credit fee of its own. It builds agents for the organization, published to chat, websites and APIs, rather than assistant seats for individual employees. It also includes a visual workflow canvas, virtual tables and routines; compare the nodes and integrations your task requires with n8n’s ecosystem.",
  },
  {
    q: "What does it take to run?",
    a: "A host with 4 vCPU and 8 GB of RAM, Docker Compose and access to a model provider. A server that size typically costs $10 to $50 a month at a cloud provider, and the cost does not grow with the number of people. Models are billed by the provider you choose, or run on a subscription you already pay for. Plan for someone to operate the deployment and for subject experts who maintain the instructions and documents.",
  },
] as const;

/** Vstorm's offer around AgenticOS, in the words vstorm.co/agenticos uses. */
export const vstorm = {
  site: "https://vstorm.co",
  agenticos: "https://vstorm.co/agenticos/",
  meeting: "https://vstorm.co/schedule-a-meeting/",
  contact: "https://vstorm.co/contact-us/",
  caseStudies: "https://vstorm.co/case-studies/",
  email: "info@vstorm.co",
  linkedin: "https://www.linkedin.com/company/vstormco/",
  x: "https://x.com/VstormCommunity",
  github: "https://github.com/vstorm-co",
  /** From vstorm.co/schedule-a-meeting and /contact-us, verbatim. */
  call: {
    length: "15 or 30 minutes, free of charge",
    leaveWith: [
      "A live look at real implementations relevant to your industry.",
      "One concrete, high-value process from your business mapped to an agentic AI solution.",
    ],
    hosts: [
      {
        name: "Antoni Kozelski",
        role: "CEO and co-founder",
        photo: "/people/antoni-kozelski.webp",
      },
      {
        name: "Bartosz Adam Gonczarek",
        role: "Co-founder and CTO",
        photo: "/people/bartosz-gonczarek.webp",
      },
    ],
    reply: "Reply within 48 hours, from a founder or principal engineer.",
  },
  /** Credentials as vstorm.co states them, word for word where it can be. */
  credentials: {
    pydantic: {
      title: "Official Pydantic implementation partner",
      body: "Typed, testable agents on Pydantic AI, the framework AgenticOS runs on.",
      href: "https://vstorm.co/pydantic-ai-development-services/",
    },
    aaif: {
      title: "Agentic AI Foundation member",
      body: "The first agentic AI engineering company to join, to contribute and help set where the field goes.",
      href: "https://aaif.io/",
    },
    awards: [
      {
        title: "Top AI company",
        by: "Clutch, 2023",
        href: "https://clutch.co/profile/vstorm-leading-ai-agent-company",
      },
      { title: "Technology Fast 50", by: "Deloitte, 2024" },
      {
        title: "Top AI company",
        by: "The Manifest, 2024",
        href: "https://themanifest.com/",
      },
    ],
  },
  /** Agents Vstorm has put in production, with the figures its case studies publish. Not AgenticOS deployments. */
  cases: [
    {
      client: "Schmitt-Thompson",
      what: "Medical triage with guideline-executing LLMs",
      from: "44%",
      to: "98%",
      unit: "accuracy",
      href: "https://vstorm.co/case-study/reaching-expert-level-medical-triage-with-guideline-executing-llms/",
    },
    {
      client: "Synera",
      what: "Text to engineering workflow",
      from: "2 hrs",
      to: "3 min",
      unit: "to generate a workflow",
      href: "https://vstorm.co/case-study/text-to-workflow-cuts-engineers-tedious-task-time-to-seconds-with-agentic-ai-platform/",
    },
    {
      client: "ARIJ Network",
      what: "Multilingual assistant for journalist training",
      from: "1%",
      to: "100%",
      unit: "of inquiries answered",
      href: "https://vstorm.co/case-study/multilingual-ai-agent-powered-chatbot-supporting-journalist-training/",
    },
    {
      client: "Mixam",
      what: "Order recommendation and completion",
      from: "~20%",
      to: "~40%",
      unit: "conversion to a final sale",
      href: "https://vstorm.co/case-study/ai-agent-for-order-recommendation-and-completion/",
    },
  ],
  phases: [
    {
      n: "01",
      title: "Foundation",
      who: "Vstorm engineers lead",
      body: "The open-source base, already built and running in production, set up in your environment.",
      gets: [
        "The layer running in your environment",
        "Your first workflow mapped",
      ],
    },
    {
      n: "02",
      title: "Engineering",
      who: "Built together with your team",
      body: "Forward-deployed engineers map your processes, redesign them for agents, then build and tailor the system in production.",
      gets: [
        "Processes redesigned for agents",
        "Agents live on your processes",
      ],
    },
    {
      n: "03",
      title: "Handover",
      who: "Your team runs it",
      body: "Upskilling, runbooks, documentation and pairing, so your team runs and evolves the system when we step back.",
      gets: [
        "Your people trained to work with agents",
        "A team that runs it without Vstorm",
      ],
    },
  ],
  figures: [
    { value: "30+", label: "production deployments" },
    { value: "25+", label: "AI engineers" },
    { value: "2017", label: "building AI systems since" },
    { value: "9M+", label: "PyPI downloads of our open-source libraries" },
  ],
} as const;

const tutorial = (slug: string) => `${DOCS}/howto/${slug}/`;

/** Six of the tutorial groups in docs/use-cases.md, three tutorials each, titles as the docs give them. */
export const useCases = [
  {
    team: "Documents and knowledge",
    color: "#bbd1ff",
    count: 6,
    items: [
      {
        title: "Build your first document agent",
        body: "Answers you can check against the document",
        href: tutorial("first-document-agent"),
      },
      {
        title: "Review a contract against your checklist",
        body: "A checklist skill applied to an agreement",
        href: tutorial("contract-review"),
      },
      {
        title: "Extract invoice data into a spreadsheet",
        body: "Invoice PDFs read in a sandbox, written to CSV",
        href: tutorial("document-extraction"),
      },
    ],
  },
  {
    team: "Customer support",
    color: "#f2b8c6",
    count: 6,
    items: [
      {
        title: "Put a support assistant on your website",
        body: "A knowledge-backed widget on a public site",
        href: tutorial("support-widget"),
      },
      {
        title: "Answer a handbook question in Slack",
        body: "The document agent in a Slack thread",
        href: tutorial("slack-handbook-assistant"),
      },
      {
        title: "Triage your inbox and draft replies",
        body: "New mail read by a Gmail trigger",
        href: tutorial("email-triage"),
      },
    ],
  },
  {
    team: "Research and analysis",
    color: "#f5cdb6",
    count: 6,
    items: [
      {
        title: "Research a question with subagents",
        body: "Sub-questions in parallel, a sourced report",
        href: tutorial("deep-research-subagents"),
      },
      {
        title: "Brief yourself on a company before a call",
        body: "A dated, sourced one-page brief",
        href: tutorial("account-research"),
      },
      {
        title: "Turn a CSV into a chart you can check",
        body: "Totals, a chart and the script behind it",
        href: tutorial("csv-chart"),
      },
    ],
  },
  {
    team: "Automation and teams of agents",
    color: "#1fb58f",
    count: 5,
    items: [
      {
        title: "Schedule a weekly report",
        body: "Republished as an app every week",
        href: tutorial("scheduled-report"),
      },
      {
        title: "Triage new GitHub issues automatically",
        body: "Triaged the moment GitHub delivers them",
        href: tutorial("github-issue-triage"),
      },
      {
        title: "Route requests to a team of specialists",
        body: "A front desk that delegates",
        href: tutorial("specialist-team"),
      },
    ],
  },
  {
    team: "Content and communication",
    color: "#d8c84a",
    count: 3,
    items: [
      {
        title: "Turn one article into social posts",
        body: "Channel posts in your brand voice",
        href: tutorial("content-repurposing"),
      },
      {
        title: "Write product descriptions from a catalogue",
        body: "Listings without invented facts",
        href: tutorial("product-descriptions"),
      },
      {
        title: "Translate documents with your terminology",
        body: "Translation that follows a glossary skill",
        href: tutorial("translation-glossary"),
      },
    ],
  },
  {
    team: "Engineering and safety",
    color: "#a99cf2",
    count: 2,
    items: [
      {
        title: "Review a change in a repository",
        body: "A diff reviewed in a sandbox",
        href: tutorial("code-review"),
      },
      {
        title: "Keep personal data out of prompts",
        body: "Redacted before the model reads it",
        href: tutorial("pii-guardrails"),
      },
      {
        title: "Call an agent from your own application",
        body: "Any published agent over HTTP",
        href: tutorial("agent-api"),
      },
    ],
  },
] as const;

export type ExplorerId =
  | "agents"
  | "chats"
  | "projects"
  | "memory"
  | "computer"
  | "tables"
  | "workflows"
  | "knowledge"
  | "control"
  | "triggers";

export interface ExplorerTab {
  id: ExplorerId;
  tab: string;
  title: string;
  body: string;
  points: readonly [string, string, string];
  href: string;
  /** Landing photograph behind the drawn window, from `public/images`. */
  photo: string;
}

/** The capability explorer: one tab per part of the product, each with a drawn window over a landing photograph. */
export const explorer: readonly ExplorerTab[] = [
  {
    id: "agents",
    tab: "Agents",
    title: "Build an agent in the browser, no code.",
    body: "Give it instructions, a model and the capabilities it may use, then publish. Every published version is kept, and the spec exports as YAML into your own git repository.",
    points: [
      "Switch capabilities on one at a time: knowledge, memory, browser, sandbox",
      "Set a budget and which tools wait for a person",
      "Publish once, answer in chat, Slack, Teams, WhatsApp or the API",
    ],
    href: `${DOCS}/first-agent/`,
    photo: "/images/hero-bg-1600.webp",
  },
  {
    id: "chats",
    tab: "Multiplayer chats",
    title: "People and agents in the same chat.",
    body: "Invite colleagues into a project chat and type @ to bring in more agents. Everyone sees who is typing, replies quote the message they answer, and each agent reads every turn under the name of the person who wrote it.",
    points: [
      "Several people and several agents in one thread",
      "Each agent answers with its own model, tools and memory",
      "The sidebar shows which agent is working or waiting on you",
    ],
    href: `${DOCS}/projects/`,
    photo: "/images/meadow-bg-1600.webp",
  },
  {
    id: "projects",
    tab: "Projects",
    title: "A home for ongoing work.",
    body: "A project holds files and instructions that every chat in it shares, whichever agent answers. Upload a brief once and next week’s chat works on the same copy. A file an agent writes in one chat is there in the next.",
    points: [
      "Shared files, shared instructions, a default agent",
      "A task table for the project, with automatic tracking",
      "Members read and continue each other’s chats",
    ],
    href: `${DOCS}/projects/`,
    photo: "/images/storm-1600.webp",
  },
  {
    id: "memory",
    tab: "Memory",
    title: "Agents that remember, and show you what.",
    body: "An agent keeps notes across conversations and records facts, preferences and decisions as plain sentences, each with its source. You can read them, correct them and make it forget.",
    points: [
      "Facts, preferences and decisions with where they came from",
      "Search past conversations and read back what was said",
      "Private to you, or shared with the team, by access rule",
    ],
    href: `${DOCS}/reference/capabilities/#memory-files`,
    photo: "/images/night-1600.webp",
  },
  {
    id: "computer",
    tab: "Browser and computer use",
    title: "Agents that click, type and operate apps.",
    body: "An agent drives a real browser through sites that need clicking, in a panel beside the chat. With the desktop app it can also use your computer’s screen, mouse and keyboard, on a device you paired and with your operating system’s consent.",
    points: [
      "Fill forms, filter, sign in and move across pages",
      "Operate any desktop application, not only web pages",
      "Require approval for each batch of actions, against a screenshot",
    ],
    href: `${DOCS}/reference/capabilities/#browser-automation`,
    photo: "/images/cta-1400.webp",
  },
  {
    id: "tables",
    tab: "Tables",
    title: "Typed tables your agents and workflows share.",
    body: "Keep orders to reconcile, leads to follow up or files to process in tables. People edit them in the console, agents read and write them through tools, and workflows and the API use the same records.",
    points: [
      "Typed columns, select options, defaults and views",
      "Every record shows who created and changed it",
      "Import and export CSV, or open a record as a document",
    ],
    href: `${DOCS}/virtual-tables/`,
    photo: "/images/hero-bg-1600.webp",
  },
  {
    id: "workflows",
    tab: "Workflows",
    title: "Jobs that take more than one step.",
    body: "Build a sequence on a canvas: read a record, call an agent, branch on what it says, loop over a list, wait for a person. Publish it as a version, like an agent, and start it on a schedule or an event.",
    points: [
      "Drag steps in and wire one step’s output into the next",
      "Approval steps that tell the person where they chose to hear it",
      "A failed test run continues from the step that failed",
    ],
    href: `${DOCS}/workflows/`,
    photo: "/images/meadow-bg-1600.webp",
  },
  {
    id: "knowledge",
    tab: "Knowledge",
    title: "Answers from your own documents.",
    body: "Upload documents or sync a Google Drive folder or an S3 bucket. AgenticOS parses, chunks and embeds them into your own Postgres, and agents answer with citations. Before a PDF is indexed you can see each page beside the text the agent will read.",
    points: [
      "Choose the PDF parser, chunking and OCR per collection",
      "Scans can go through a vision model you choose",
      "Embeddings stay in your database, separated per organization",
    ],
    href: `${DOCS}/file-processing/`,
    photo: "/images/storm-1600.webp",
  },
  {
    id: "control",
    tab: "Approvals and budgets",
    title: "A person decides where it matters.",
    body: "Choose which tools wait for a person before they run: per capability, per tool, per MCP server. Budgets are checked before each model request, so a run stops at its limit instead of being counted afterwards.",
    points: [
      "Approve from the console, your phone or a chat app",
      "An approval is decided once, never twice",
      "Alerts at the spending thresholds you set, per agent",
    ],
    href: `${DOCS}/governance/`,
    photo: "/images/night-1600.webp",
  },
  {
    id: "triggers",
    tab: "Triggers and schedules",
    title: "Agents that run without anyone typing.",
    body: "Schedule a run, or fire one when something happens: a GitHub issue, a HubSpot or Zendesk event, new mail in Gmail or Outlook, a file in Drive or OneDrive, a calendar event. Same agent, same budget, same record.",
    points: [
      "Weekly reports, digests and checks on a schedule",
      "Pushed events by webhook, or polled from connected accounts",
      "Results posted to the chat or channel your team reads",
    ],
    href: `${DOCS}/triggers/`,
    photo: "/images/cta-1400.webp",
  },
];
