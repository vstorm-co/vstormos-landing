import { comparisons, type Comparison } from "@/compare";
import { cloud, connections, DOCS, faq, links, RELEASE, surfaces, vstorm } from "@/content";
import { CONTENT_UPDATED, PAGE_URL } from "@/lib/site";
import { useCaseGuides } from "@/use-case-guides";

/** What language models and AI search read about the site (https://llmstxt.org), built from the same constants as the pages. */

const page = (path: string) => `${PAGE_URL}/${path}`;
const list = (items: readonly string[]) => items.map((item) => `- ${item}`).join("\n");

const updated = new Date(CONTENT_UPDATED).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const INTRO = `# AgenticOS

> AgenticOS is an open-source, self-hosted AI agent platform for companies (Apache-2.0). Teams build and publish AI teammates in a browser; the agents work with files, run code in a sandbox, browse the web and use the company's own tools and knowledge, within budgets, roles and approvals. Engineers extend it in typed Python. It is built on Pydantic AI by Vstorm.`;

const FACTS = [
  "Licence: Apache-2.0. Commercial use, modification and private deployment are allowed. Self-hosting has no seat or credit fee; you pay for your infrastructure and for the models you use. The default PDF parser is a bundled AGPL-3.0 component.",
  "Where it runs: your own servers, with Docker Compose or a maintained Helm chart for Kubernetes. A host with 4 vCPU and 8 GB of RAM is enough to start, typically $10 to $50 a month in the cloud. With Ollama or vLLM the models run on your hardware too.",
  `AgenticOS Cloud: a private server per company, set up and run by Vstorm, at ${cloud.price} per person a month for 1 to ${cloud.maxSeats} people. AI models are billed separately by your own provider. Set up within one working day; full refund on request within 14 days. ${page("cloud/")}`,
  "Models: 28 providers, hosted (OpenAI, Anthropic, Google Gemini, Mistral and others), through your cloud contract (Azure OpenAI, AWS Bedrock, Google Vertex AI) or local. Each agent has its own model.",
  `Subscriptions people already pay for: each person can sign in with a supported plan, such as Claude (Pro, Max) or ChatGPT through Codex, and run agents on it with no API key. A subscription stays personal: schedules, workflows, API calls and website visitors run on company keys or your own models. Providers set their own terms for using a plan outside their apps. ${page("cloud/")}#models`,
  "Coding agents: an agent can hand software work to Claude Code or Codex in a sandbox; in the desktop app a chat can use a coding agent already installed on the computer, with its own sign-in.",
  "Built-in capabilities, switched on per agent: knowledge search with citations (RAG), skills, context, memory, projects, web search, a real web browser the user can take over, computer use, a code sandbox, a coding agent, drawings, charts, image and video generation, published apps, workflows, tables, subagents, planning, telephone calls, and guardrails that redact secrets and personal data.",
  `Integrations: 4,700+ MCP servers in the gallery, built-in accounts for ${connections.slice(0, 2).map((item) => item.title).join(" and ")}, and document sync from Google Drive, S3 or MinIO, Git, websites, SharePoint and OneDrive.`,
  `Where agents answer: ${surfaces.join(", ")}, plus desktop and phone apps and A2A for other agents.`,
  "Automation: a visual workflow canvas with typed steps, virtual tables for structured records, and routines for schedules and events.",
  "Quality: eval runs score an agent version against a versioned dataset and a baseline; suites can gate promotion between environments.",
  "Control: six built-in roles, custom roles, groups and per-resource sharing; company sign-in through OIDC, LDAP and Kerberos; monthly budgets per agent and organization, checked before each model request; approvals for sensitive tools; a tamper-evident audit log; an encrypted credential vault.",
  "Not available yet: native MFA, SAML and SCIM. MFA comes from the identity provider, and SAML works through a broker such as Keycloak.",
  "Agents are versioned specs that export to YAML. AgenticOS is also an MCP server: Claude Code, Codex and Cursor can run its agents and read runs.",
  "Install: curl -fsSL https://raw.githubusercontent.com/vstorm-co/agenticos/main/scripts/quickstart.sh | bash",
];

const MAKER = `Vstorm (${vstorm.site}) is an agentic AI engineering company from Wrocław, Poland: an official Pydantic implementation partner, a member of the Agentic AI Foundation and a 2026 recipient of its Open Agentic AI Innovation Award (https://aaif.io/blog/winners-of-the-first-aaif-annual-technical-excellence-awards). The award recognizes standards contributions; it is not a product security certification or a ranking of agent platforms.

AgenticOS is software anyone can run. Vstorm also rolls it out for companies: you pay for implementation and tailoring, with no subscription, no seat count and no long-term commitment. ${page("cloud/")}#rollout`;

const heading = (item: Comparison) => (item.name.includes(" / ") ? item.name.replace(" / ", " and ") : item.name);

export function llms(): string {
  return `${INTRO}

Key facts (AgenticOS v${RELEASE}, checked ${updated}):

${list(FACTS)}

## Pages

- [Home](${page("")}): what agents build, what it costs, how they are kept under control
- [Product tour](${page("product/")}): AI teammates, apps, tables, workflows, projects and routines
- [AgenticOS Cloud](${page("cloud/")}): the private hosted server, its price and the rollout service
- [For developers](${page("developers/")}): Pydantic AI, the HTTP API, the MCP server and your own capabilities

## Use cases

${useCaseGuides.map((item) => `- [${item.metaTitle}](${page(`use-cases/${item.slug}/`)}): ${item.description}`).join("\n")}

## Comparisons

- [All comparisons](${page("compare/")}): where each product runs, its licence and its models
${comparisons.map((item) => `- [AgenticOS vs ${heading(item)}](${page(`compare/${item.slug}/`)}): ${item.description}`).join("\n")}

## Docs and source

- [Documentation](${links.docs})
- [Installation](${links.install}): Docker Compose setup and the installer
- [Capability reference](${links.capabilities}): every capability, its tools and settings
- [Security and data flows](${DOCS}/security/): threat model, controls, what leaves the deployment
- [Tutorials](${DOCS}/use-cases/): 30 tutorials, each with a check you can run
- [GitHub repository](${links.repo})
- [Release notes](${DOCS}/release-notes/)

## Who makes it

${MAKER}

Contact: ${vstorm.contact} or ${vstorm.email}

## Optional

- [The full text](${page("llms-full.txt")}): questions and answers, and every comparison side by side
`;
}

/** The same facts with the answers and comparison tables in full, for a model that reads one file. */
export function llmsFull(): string {
  const questions = [...faq, ...cloud.questions].map((item) => `### ${item.q}\n\n${item.a}`).join("\n\n");
  const compared = comparisons.map((item) => {
    const { checked, glance, enough, faq: asked } = item.facts;
    return `## AgenticOS vs ${heading(item)}

${page(`compare/${item.slug}/`)}${checked ? `\nVendor pages checked ${checked}.` : ""}

${item.lead}

${glance.map((row) => `- ${row.area}. ${heading(item)}: ${row.them.join(" ")} AgenticOS: ${row.us}`).join("\n")}

Choose ${heading(item)} if:

${list(enough)}

${asked.map((entry) => `### ${entry.q}\n\n${entry.a}`).join("\n\n")}`;
  });
  return `${INTRO}

Key facts (AgenticOS v${RELEASE}, checked ${updated}):

${list(FACTS)}

## Who makes it

${MAKER}

## Questions and answers

${questions}

${compared.join("\n\n")}
`;
}
