import { JsonLd } from "@/components/json-ld";
import { AccountList, ModelSources, PlanRules } from "@/components/pages/plans";
import { Closing } from "@/components/shared/closing";
import { PriceButton, SelfHostButton } from "@/components/shared/links";
import { PayBand } from "@/components/shared/pay-band";
import { PageTop, Questions } from "@/components/shared/section";
import { SitePage } from "@/components/shared/site-page";
import { faqData } from "@/lib/faq-data";
import { breadcrumb, pageMetadata } from "@/lib/page-meta";

const PATH = "subscriptions/";

export const metadata = pageMetadata(
  PATH,
  "Use your Claude, ChatGPT and Kimi plans with AI agents",
  "Run AI agents on the Claude Pro or Max, ChatGPT and Kimi plans your team already pays for. No API key, self-hosted, open source.",
);

const faq = [
  {
    q: "Can I use my Claude Pro or Max subscription with AgenticOS?",
    a: "Yes. Choose Claude Code (Pro, Max) under Your subscriptions in the model picker and connect your account. Your agents then run on that plan inside AgenticOS, with its instructions and tools, and with no Anthropic API key. Anthropic sets the terms for using a plan outside its own apps; check them before relying on it.",
  },
  {
    q: "Can agents run on a ChatGPT plan without an API key?",
    a: "Yes. Connect ChatGPT through Codex, and a person's agents run on their own ChatGPT plan instead of a metered OpenAI API key.",
  },
  {
    q: "Does it work with Gemini or a Google account?",
    a: "Yes. Connect a Google Antigravity account in the console, or use Gemini through Antigravity as a local coding agent in the desktop app. A Gemini API key also works as a regular model provider.",
  },
  {
    q: "Which coding plans work through a plan key?",
    a: "OpenCode Go, Kimi Code, the Z.AI GLM Coding Plan, the Alibaba Coding Plan, Ollama Cloud and MiniMax. Store the plan's key and its own model list appears; a plan key is not interchangeable with the vendor's metered API key.",
  },
  {
    q: "Can the whole team share one subscription?",
    a: "No. A subscription belongs to the person who signed in, and a chat uses only that person's accounts. Give shared and automated agents a company key, or run them on your own models through Ollama or vLLM.",
  },
  {
    q: "Do budgets and approvals still apply?",
    a: "Yes. Roles, approvals and the audit log apply to every chat. Budgets record subscription runs without a price, since the provider does not meter a plan per token, and the remaining allowance is shown per account.",
  },
  {
    q: "Do the providers allow this?",
    a: "Each provider sets its own terms, and some restrict using a plan outside their own apps or coding tools and may limit or suspend an account. AgenticOS states this in the console and the account owner accepts the risk. For work the whole company relies on, use company API keys or your own models.",
  },
] as const;

export default function SubscriptionsPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [breadcrumb(PATH, "Subscriptions"), faqData(PATH, faq)] }} />
      <SitePage current="/subscriptions/">
        <PageTop
          title="Bring the AI plan you already pay for."
          lead="Sign in with your own Claude, ChatGPT or another plan and run your agents on it. No extra API key."
          actions={
            <>
              <PriceButton />
              <SelfHostButton />
            </>
          }
        >
          <AccountList />
        </PageTop>
        <ModelSources />
        <PlanRules />
        <PayBand />
        <Questions items={faq} title="Questions about plans." agent={0} />
        <Closing />
      </SitePage>
    </>
  );
}
