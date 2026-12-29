/**
 * Writes src/lib/comparison-guides.generated.ts from the comparison guides in the AgenticOS docs.
 *   node scripts/gen-comparisons.mjs ../agenticos            reads docs/about at origin/main
 * The guides hold the sourced facts. FIXES below brings the ones written before a release up to date;
 * drop a fix once the guide says the same.
 */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const repo = process.argv[2] ?? "../agenticos";
const GUIDES = {
  "chatgpt-enterprise": "chatgpt",
  "claude-enterprise": "claude-apps",
  "copilot-studio": "copilot-studio",
  n8n: "n8n",
  dify: "dify",
  sauna: "sauna",
  kortix: "kortix",
  lobehub: "lobehub",
  onyx: "onyx",
  "open-webui-librechat": "open-webui-librechat",
  agno: "agno",
  openagents: "openagents",
  openhuman: "openhuman",
  "diy-stack": "diy-stack",
  langdock: "langdock",
  dust: "dust",
  mistral: "mistral",
  deepset: "deepset",
  "slack-agents": "slack-agents",
  "gemini-enterprise": "gemini-enterprise",
  "microsoft-agent-365": "microsoft-agent-365",
  viktor: "viktor",
  "claude-code": "claude-code",
  codex: "codex",
  opencode: "opencode",
  openclaw: "openclaw",
};

const CHANNELS = "Web chat, widget, hosted page, API, Slack, Teams, WhatsApp, Telegram, Mattermost, Discord, Matrix, SMS, email, iMessage and telephone calls";

/** WhatsApp came in 1.112.0 and custom roles in 1.128.0; both are younger than the guides. */
const FIXES = [
  [/Web chat(?: with voice calls)?, widget, hosted page, HTTP API, WebSocket, Slack, Microsoft Teams, Telegram, Mattermost, Discord, Matrix, SMS, email, iMessage, telephone calls/g, CHANNELS],
  [/^Slack, Microsoft Teams, Telegram, Mattermost,/, "Slack, Teams, WhatsApp, Telegram, Mattermost,"],
  [/You need WhatsApp today; AgenticOS has no WhatsApp channel\./, ""],
  [/, but has no WhatsApp channel and governs agents in its own console/, ", and governs agents in its own console"],
  [/Power Platform connectors, agent flows or WhatsApp, or/, "Power Platform connectors or agent flows, or"],
  [/You need its human-review channels such as WhatsApp or Gmail, or its library/, "You need its library"],
  [/, but no WhatsApp channel and far fewer/, ", but far fewer"],
  [/iMessage, an iOS app or Superhuman is where you want to talk to it\. AgenticOS has none of these\./, "Superhuman is where you want to talk to it. AgenticOS has no Superhuman integration."],
  [/, and still lacks SAML, SCIM and custom roles/, ", and still lacks SAML and SCIM"],
  [/You need SAML, SCIM or custom roles today\. AgenticOS has none of them yet; SAML/, "You need SAML or SCIM today. AgenticOS has neither yet; SAML"],
  [/; six built-in roles and per-resource grants; no SAML, SCIM or custom roles yet/, "; six built-in roles, custom roles and per-resource grants; no SAML or SCIM yet"],
  [/^SAML and SCIM, custom roles and security certifications/, "SAML and SCIM, and security certifications"],
  [/(six) roles(, 33 permissions)?/gi, (_, six) => `${six} built-in roles, custom roles`],
  [/custom roles with per-resource grants/g, "custom roles with per-resource grants"],
  [/custom roles and per-resource grants and/g, "custom roles, per-resource grants and"],
  [/Custom roles and SCIM are not there yet\./, "SCIM is not there yet."],
  [/The six built-in roles, custom roles are fixed\. Custom roles, like SCIM, are not available yet\./, "SCIM is not available yet."],
  [/will shut down on 30 November 2026\. The Evals platform and saved prompt objects end on the same date\./, "would shut down on 30 November 2026, together with the Evals platform and saved prompt objects."],
  [/after it shuts down\?/, "after its shutdown?"],
  [/; see security$/, ""],
  [/ ?Record (?:the results?|what each allows) with the comparison method\./, ""],
  [/; see AgenticOS vs ChatGPT\./, "."],
  [/the shared document agent/g, "the same document agent"],
  [/the shared document fixture/g, "the same handbook"],
  [/the first document agent fixture/g, "the same document task"],
  [/ask the first document agent questions/, "ask the same questions"],
  [/^Nobody is available to deploy and operate a platform\.$/, ""],
  [/^You want a managed service that starts in minutes and you have no team to run servers\.$/, "You want a service that starts in minutes."],
  [/^Your infrastructure(, with Docker Compose)?$/, "Your infrastructure, or a private server we run for you"],
  [/^No licence(?: or seat)? fee.*$/, "No licence or seat fee when you run it; you pay for models and infrastructure. Or $29 per person a month for a private server we run"],
  [/^Model usage at your provider's rates, plus infrastructure$/, "No seat fee when you run it; you pay for models and infrastructure. Or $29 per person a month for a private server we run"],
];

const SECTIONS = {
  further: /^Where AgenticOS goes further$/,
  enough: /^When .+ (?:better fit|enough|the right tool)$/,
  together: /^(?:Use (?:them together|both)|Better together|Keep parts you already run)$/,
  trial: /^(?:Try |Compare a change)/,
  faq: /^Frequently asked questions$/,
};

function plain(markdown) {
  let text = markdown
    .replace(/\s*\(\[[^\]]*\]\([^)]*\)\)/g, "")
    .replace(/(?:^|\s)(?:See|Record (?:what each product allows, refuses and logs|the results),? with) (?:the )?\[[^\]]*\]\([^)]*\)\.?/g, "")
    .replace(/; see \[bundled component licences\]\([^)]*\)/g, "")
    .replace(/!?\[([^\]]*)\]\([^)]*\)(?:\{[^}]*\})?/g, "$1")
    .replace(/[`*]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  for (const [from, to] of FIXES) text = text.replace(from, to);
  return text.trim();
}

/** Paragraphs and list items, in order; a list item keeps a bullet mark so the page can set it as one. */
function blocks(lines) {
  const found = [];
  let open = false;
  for (const line of lines) {
    if (line.trim() === "") open = false;
    else if (/^- |^\d+\. /.test(line)) {
      found.push(`• ${line.replace(/^- |^\d+\. /, "")}`);
      open = true;
    } else if (/^[|!]|^```/.test(line)) open = false;
    else if (open) found[found.length - 1] += ` ${line.trim()}`;
    else {
      found.push(line.trim());
      open = true;
    }
  }
  return found.map(plain).filter((text) => text !== "" && text !== "•");
}

function split(lines, mark) {
  const parts = [];
  for (const line of lines) {
    if (line.startsWith(mark)) parts.push({ title: plain(line.slice(mark.length).replace(/\{.*\}$/, "")), lines: [] });
    else parts.at(-1)?.lines.push(line);
  }
  return parts;
}

function table(lines) {
  const [head, , ...rows] = lines.filter((line) => line.startsWith("|")).map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim()));
  const ours = head.indexOf("AgenticOS") > 0 ? head.indexOf("AgenticOS") : head.length - 1;
  const theirs = head.map((_, index) => index).filter((index) => index > 0 && index !== ours);
  return rows.map((row) => ({
    area: plain(row[0]),
    them: theirs.map((index) => (theirs.length > 1 ? `${head[index]}: ${plain(row[index])}` : plain(row[index]))),
    us: plain(row[ours]),
  }));
}

const guides = {};
for (const [slug, file] of Object.entries(GUIDES)) {
  const source = execFileSync("git", ["-C", repo, "show", `origin/main:docs/about/${file}.md`], { encoding: "utf8" });
  const sections = split(source.split("\n"), "## ");
  const find = (pattern) => sections.find((section) => pattern.test(section.title))?.lines ?? [];
  const points = (lines) => split(lines, "### ").map((part) => ({ title: part.title, body: blocks(part.lines) }));
  const guide = {
    checked: source.match(/Sources checked (\d+ \w+ \d{4})/)?.[1] ?? null,
    glance: table(find(/^(?:At a glance|What each part does)$/)),
    further: points(find(SECTIONS.further)),
    enough: blocks(find(SECTIONS.enough))
      .filter((text) => text.startsWith("•"))
      .map((text) => plain(text.slice(2)))
      .filter(Boolean),
    together: blocks(find(SECTIONS.together)),
    trial: blocks(find(SECTIONS.trial)),
    faq: points(find(SECTIONS.faq)).map((item) => ({ q: item.title, a: item.body.join(" ") })),
  };
  for (const key of ["glance", "further", "enough", "faq"]) if (guide[key].length === 0) throw new Error(`${file}.md has no "${key}"`);
  guides[slug] = guide;
}

writeFileSync(
  new URL("../src/lib/comparison-guides.generated.ts", import.meta.url),
  `// Generated by scripts/gen-comparisons.mjs from docs/about in the AgenticOS repository. Do not edit.\nimport type { ComparisonGuide } from "@/compare";\n\nexport const COMPARISON_GUIDES: Readonly<Record<string, ComparisonGuide>> = ${JSON.stringify(guides, null, 2)};\n`,
);
console.log(Object.entries(guides).map(([slug, g]) => `${slug}: ${g.glance.length} rows, ${g.further.length} differences, ${g.enough.length} reasons, ${g.faq.length} questions, together ${g.together.length}, trial ${g.trial.length}`).join("\n"));
