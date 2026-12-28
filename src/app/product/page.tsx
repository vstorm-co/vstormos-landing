import { FolderStack } from "@/components/folders/folder-stack";
import { JsonLd } from "@/components/json-ld";
import { Everywhere } from "@/components/pages/everywhere";
import { PriceButton, SelfHostButton } from "@/components/shared/links";
import { Closing } from "@/components/shared/closing";
import { LiveBrowser, QuoteApp, RoutineList, SkillNote, SourcedAnswer, TeamChat } from "@/components/shared/fragments";
import { ApprovalFlow } from "@/components/shared/interactive-fragments";
import { PayBand } from "@/components/shared/pay-band";
import { Permissions } from "@/components/shared/permissions";
import { ProductShots } from "@/components/shared/product-shots";
import { PageTop, SceneCard, Section } from "@/components/shared/section";
import { SitePage } from "@/components/shared/site-page";
import { breadcrumb, pageMetadata } from "@/lib/page-meta";

const PATH = "product/";

export const metadata = pageMetadata(
  PATH,
  "Product tour: AI teammates, apps and workflows",
  "A tour of AgenticOS: AI teammates that delegate, browse, run code, draw, build apps and follow your team's skills, in the browser, desktop and phone apps.",
);

export default function ProductPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [breadcrumb(PATH, "Product")] }} />
      <SitePage current="/product/">
        <PageTop
          title="One workspace for your AI agents."
          lead="Ask for something and get a thing you can use: an app, a table, a workflow, a chart or a routine."
          actions={
            <>
              <PriceButton />
              <SelfHostButton />
            </>
          }
        >
          <FolderStack />
        </PageTop>
        <Section title="They get better at your job." lead="Teach them once, then let them work on their own.">
          <div className="bento">
            <SceneCard span="span-7" title="Work in the same chat" body="Mention an agent and it joins in, with the same files and the same history as your team.">
              <TeamChat />
            </SceneCard>
            <SceneCard span="span-5" title="Answers with the source" body="Point it at your files. Every answer shows the page it came from." color="#bbd1ff">
              <SourcedAnswer />
            </SceneCard>
            <SceneCard span="span-5" title="Draw how work moves" body="Connect agents, tools and approvals. Nothing goes out without a yes." color="#ffc24b">
              <ApprovalFlow />
            </SceneCard>
            <SceneCard span="span-7" title="Let them use the web" body="An agent opens a real browser and clicks through for you. Take the wheel at any moment.">
              <LiveBrowser />
            </SceneCard>
            <SceneCard span="span-4" title="Work on a schedule" body="Give an agent a time or an event, and it starts by itself." color="#5fe0b4">
              <RoutineList />
            </SceneCard>
            <SceneCard span="span-4" title="Skills you can write" body="Put your way of working into a short text. Any agent can use it.">
              <SkillNote />
            </SceneCard>
            <SceneCard span="span-4" title="Answers become apps" body="Share a calculator or a live page with one link." color="#ff9fc6">
              <QuoteApp />
            </SceneCard>
          </div>
        </Section>
        <ProductShots />
        <Permissions />
        <Everywhere />
        <PayBand />
        <Closing />
      </SitePage>
    </>
  );
}
