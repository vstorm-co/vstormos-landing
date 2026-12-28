import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { Character, type AgentIndex } from "@/components/shared/character";
import { ShopHelper, SourcedAnswer, TeamChat } from "@/components/shared/fragments";
import { ApprovalFlow } from "@/components/shared/interactive-fragments";
import { linkProps } from "@/components/shared/links";
import { Section } from "@/components/shared/section";
import { useCases } from "@/content";
import { asset } from "@/lib/site";
import { useCaseGuides } from "@/use-case-guides";

interface GuideLook {
  title: string;
  body: string;
  color: string;
  span: string;
  scene: ReactNode;
}

const LOOKS: Readonly<Record<string, GuideLook>> = {
  "company-knowledge-assistant": {
    title: "Answers from your own documents",
    body: "Ask a question and get the answer with its source, from your handbook, contracts or research.",
    color: "#bbd1ff",
    span: "span-5",
    scene: <SourcedAnswer />,
  },
  "ai-shopping-assistant": {
    title: "A helper for your online shop",
    body: "Customers describe what they need and the agent suggests products from your catalog.",
    color: "#ff9fc6",
    span: "span-7",
    scene: <ShopHelper />,
  },
  "ai-workspace-for-teams": {
    title: "One place for people and agents",
    body: "Share briefs, files and instructions, and let several people work with the same agents.",
    color: "#5fe0b4",
    span: "span-7",
    scene: <TeamChat />,
  },
  "ai-workflow-automation": {
    title: "From a request to finished work",
    body: "Connect the steps, add an agent where it helps, and keep every result in a table.",
    color: "#ffc24b",
    span: "span-5",
    scene: <ApprovalFlow />,
  },
};

export function guideLook(slug: string): GuideLook {
  const look = LOOKS[slug];
  if (look === undefined) throw new Error(`The use case "${slug}" has no look in pages/use-cases.tsx`);
  return look;
}

export function GuideTiles() {
  return (
    <div className="bento">
      {useCaseGuides.map((guide) => {
        const look = guideLook(guide.slug);
        return (
          <div key={guide.slug} className={`card ${look.span}`} style={{ background: look.color }}>
            <div className="flex flex-1 flex-col justify-center px-4 pt-[18px] desk:min-h-[330px] desk:px-[30px] desk:pt-[30px]">{look.scene}</div>
            <div className="relative z-10 px-5 pb-6 pt-[18px] desk:px-8 desk:pb-8 desk:pt-6">
              <h2 className="heading">{look.title}</h2>
              <p className="mt-[7px] max-w-[480px] text-[16.5px] leading-[1.45]">{look.body}</p>
              <a href={asset(`/use-cases/${guide.slug}/`)} className="btn btn-ink mt-[18px]" aria-label={`See how: ${look.title}`}>
                See how
                <ArrowRight aria-hidden className="size-[18px]" strokeWidth={2.2} />
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const TEAM_LOOKS: readonly { agent: AgentIndex; color?: string }[] = [{ agent: 3, color: "#ffc24b" }, { agent: 1 }, { agent: 0, color: "#bbd1ff" }, { agent: 2 }, { agent: 4, color: "#ff9fc6" }, { agent: 3 }];

export function SmallerIdeas() {
  return (
    <Section title="Or start smaller." lead="Each guide has a prompt and a way to check the result.">
      <div className="bento">
        {useCases.map((group, index) => {
          const look = TEAM_LOOKS[index % TEAM_LOOKS.length];
          return (
            <div key={group.team} className="card span-4 px-[18px] pb-2.5 pt-5 desk:px-7 desk:pb-4 desk:pt-7" style={{ background: look?.color }}>
              <span className="mb-2 flex items-center gap-3.5">
                <span aria-hidden className="w-[52px] flex-none">
                  <Character agent={look?.agent ?? 0} />
                </span>
                <h3 className="heading">{group.team}</h3>
              </span>
              <ul>
                {group.items.map((item) => (
                  <li key={item.title} className="border-b border-ink/12 last:border-0">
                    <a {...linkProps(item.href)} className="flex min-h-14 items-center justify-between gap-3 py-1.5 text-[17px] font-medium leading-[1.3]">
                      {item.title}
                      <ArrowRight aria-hidden className="size-[19px] flex-none" strokeWidth={2.2} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
