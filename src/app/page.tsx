import { FolderStack } from "@/components/folders/folder-stack";
import { PhonesFolder } from "@/components/folders/phones-folder";
import { PlugFolder } from "@/components/folders/plug-folder";
import { AgentRecipe } from "@/components/home/agent-recipe";
import { FinalCrowd } from "@/components/home/final-crowd";
import { Hero } from "@/components/home/hero";
import { Teamwork } from "@/components/home/teamwork";
import { ToolWall } from "@/components/home/tool-wall";
import { JsonLd } from "@/components/json-ld";
import { PhoneScroll } from "@/components/scenes/fluid-scene";
import { ScrollScene } from "@/components/scenes/scene";
import { Permissions } from "@/components/shared/permissions";
import { Pricing } from "@/components/shared/pricing";
import { Proof } from "@/components/shared/proof";
import { RivalTiles } from "@/components/shared/rival-tiles";
import { Questions, Section } from "@/components/shared/section";
import { SitePage } from "@/components/shared/site-page";
import { faq } from "@/content";
import { faqData } from "@/lib/faq-data";

/** The questions a buyer asks first; the docs answer the rest. */
const QUESTIONS = [
  "Do we need engineers to use it?",
  "Is AgenticOS free for commercial use?",
  "Can it use the AI subscriptions we already pay for?",
  "Can it run with local models only?",
  "How does it keep agents under control?",
  "Can several people work with the same agents at once?",
  "Can I use AgenticOS on iPhone or Android?",
].map((question) => {
  const item = faq.find((entry) => entry.q === question);
  if (item === undefined) throw new Error(`No answer in content.ts for "${question}"`);
  return item;
});

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...faqData("", QUESTIONS) }} />
      <SitePage>
        <Hero />
        <PlugFolder />
        <Section title="Ask for it. Watch it get built." lead="Whatever your agents make stays in your workspace, ready for the whole team.">
          <FolderStack />
        </Section>
        <Teamwork />
        <PhoneScroll name="eye-tall" label="Through the agent’s eye" screens={3.4} wide={<ScrollScene name="eye" color="#171c42" label="Through the agent’s eye" screens={3.4} />} />
        <AgentRecipe />
        <Pricing />
        <Permissions />
        <ToolWall />
        <Proof />
        <RivalTiles />
        <PhonesFolder />
        <Questions items={QUESTIONS} />
        <FinalCrowd />
      </SitePage>
    </>
  );
}
