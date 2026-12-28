import { Check } from "lucide-react";

import { Character, type AgentIndex } from "@/components/shared/character";
import { LinkButton } from "@/components/shared/links";
import { Section } from "@/components/shared/section";
import { vstorm } from "@/content";
import { asset } from "@/lib/site";

const PHASE_LOOKS: readonly { color: string; agent: AgentIndex }[] = [
  { color: "#bbd1ff", agent: 3 },
  { color: "#ffc24b", agent: 2 },
  { color: "#5fe0b4", agent: 1 },
];

/** Vstorm's own project offer, for companies that want more than a hosted workspace. */
export function Rollout() {
  return (
    <Section id="rollout" title="Want us to build it with you?" lead="For larger projects, the team behind AgenticOS builds your agents, trains your people and hands it over.">
      <ol className="bento">
        {vstorm.phases.map((phase, index) => {
          const look = PHASE_LOOKS[index];
          return look === undefined ? null : (
            <li key={phase.title} className="card span-4 px-[22px] py-6 desk:px-[30px] desk:pb-[34px] desk:pt-8" style={{ background: look.color }}>
              <span aria-hidden className="bob mb-5 block w-[76px] desk:w-[104px]">
                <Character agent={look.agent} />
              </span>
              <h3 className="heading !text-[28px] desk:!text-[34px]">{phase.title}</h3>
              <b className="mb-5 mt-1.5">{phase.who}</b>
              <ul className="mt-auto grid gap-2.5 font-medium">
                {phase.gets.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check aria-hidden className="mt-[3px] size-5 flex-none" strokeWidth={2.6} />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex flex-col gap-6 rounded-[30px] bg-ink p-[22px] text-white desk:mt-[18px] desk:flex-row desk:items-center desk:justify-between desk:rounded-[44px] desk:px-10 desk:py-8">
        <ul className="grid gap-4 tab:grid-cols-2 desk:gap-9">
          {vstorm.call.hosts.map((host) => (
            <li key={host.name} className="flex items-center gap-3.5">
              <img src={asset(host.photo)} alt="" className="size-[62px] flex-none rounded-full object-cover object-[50%_20%] desk:size-[76px]" />
              <span className="leading-tight">
                <b className="block text-[17px] desk:text-[19px]">{host.name}</b>
                <span className="text-[15px] text-[#d5d8e2]">{host.role}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="flex flex-none flex-col gap-2.5 min-[1240px]:flex-row">
          <LinkButton href={vstorm.meeting} tone="line">
            Book a free call
          </LinkButton>
          <a href={vstorm.caseStudies} target="_blank" rel="noreferrer" className="grid min-h-11 place-items-center px-4 font-medium underline underline-offset-4">
            Case studies
          </a>
        </div>
      </div>
    </Section>
  );
}
