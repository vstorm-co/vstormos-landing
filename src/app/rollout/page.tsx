import { ArrowRight, Check } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { Character, type AgentIndex } from "@/components/shared/character";
import { LinkButton, linkProps } from "@/components/shared/links";
import { PayBand } from "@/components/shared/pay-band";
import { PageTop, Section } from "@/components/shared/section";
import { SitePage } from "@/components/shared/site-page";
import { vstorm } from "@/content";
import { breadcrumb, pageMetadata } from "@/lib/page-meta";
import { asset } from "@/lib/site";

const PATH = "rollout/";

export const metadata = pageMetadata(
  PATH,
  "Rollout by Vstorm: implementation and support",
  "Vstorm, the team behind AgenticOS, rolls it out in your company: processes mapped, agents in production, your people trained and support after. No seat fees.",
);

const PHASE_LOOKS: readonly { color: string; agent: AgentIndex; step: string }[] = [
  { color: "#bbd1ff", agent: 3, step: "desk:mt-[108px]" },
  { color: "#ffc24b", agent: 2, step: "desk:mt-[54px]" },
  { color: "#5fe0b4", agent: 1, step: "" },
];

const CASE_COLORS = ["#bbd1ff", "#ff9fc6", "#ffc24b", "#5fe0b4"];

const PARTNERS = [
  { name: "Pydantic", role: "Official implementation partner" },
  { name: "OpenAI", role: "Select Partner" },
  { name: "Anthropic", role: "Claude Certified Services Partner" },
  { name: "Agentic AI Foundation", role: "Member" },
  { name: "Clutch", role: "Top AI company, 2023" },
  { name: "Deloitte", role: "Technology Fast 50, 2024" },
];

function Phases() {
  return (
    <Section title="Three phases. Then your team runs it." lead="You pay for the implementation. No seat count and no long-term commitment.">
      <ol className="bento">
        {vstorm.phases.map((phase, index) => {
          const look = PHASE_LOOKS[index];
          return look === undefined ? null : (
            <li key={phase.title} className={`card span-4 px-[22px] py-6 desk:px-[30px] desk:pb-[34px] desk:pt-8 ${look.step}`} style={{ background: look.color }}>
              <span aria-hidden className="bob mb-5 block w-[88px] desk:w-[118px]">
                <Character agent={look.agent} />
              </span>
              <h3 className="heading !text-[28px] desk:!text-[34px]">{phase.title}</h3>
              <b className="mt-1.5">{phase.who}</b>
              <p className="mb-5 mt-3 text-[16.5px]">{phase.body}</p>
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
    </Section>
  );
}

function Cases() {
  return (
    <Section title="What Vstorm has built for clients.">
      <div className="bento">
        {vstorm.cases.map((item, index) => (
          <a key={item.client} {...linkProps(item.href)} className="card span-6 justify-between gap-5 px-5 py-[22px] desk:gap-[34px] desk:px-[34px] desk:py-8">
            <span>
              <h3 className="heading">{item.client}</h3>
              <span className="mt-[5px] block text-[16.5px] leading-snug text-body">{item.what}</span>
            </span>
            <span>
              <span className="figure flex items-center gap-3 text-[40px] desk:gap-5 desk:text-[62px]">
                <span className="text-muted">{item.from}</span>
                <ArrowRight aria-label="to" className="size-7 flex-none" strokeWidth={2.4} />
                <span className="rounded-[0.3em] px-[0.22em] pb-[0.1em] pt-[0.06em]" style={{ background: CASE_COLORS[index] }}>
                  {item.to}
                </span>
              </span>
              <span className="mt-3 block text-[16px]">{item.unit}</span>
            </span>
          </a>
        ))}
      </div>
      <p className="mx-auto mt-[22px] max-w-[620px] text-center text-[15px] text-muted">Figures from each client’s case study on vstorm.co. Not all of these projects run on AgenticOS.</p>
    </Section>
  );
}

function Company() {
  return (
    <Section title="Who you will work with.">
      <dl className="mb-3 grid grid-cols-2 gap-[30px] rounded-[30px] bg-ink px-[22px] py-8 text-white desk:mb-[18px] desk:grid-cols-4 desk:rounded-[44px] desk:px-14 desk:py-[54px]">
        {vstorm.figures.map((figure) => (
          <div key={figure.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-[9px] text-[16px] leading-snug text-[#d5d8e2]">{figure.label}</dt>
            <dd className="figure text-[min(50px,13vw)] desk:text-[78px]">{figure.value}</dd>
          </div>
        ))}
      </dl>
      <ul className="bento">
        {PARTNERS.map((partner) => (
          <li key={partner.name} className="card span-4 !col-auto px-5 py-[18px] desk:!col-span-4 desk:px-7 desk:py-6">
            <b className="text-[20px]">{partner.name}</b>
            <span className="mt-[3px] text-[16px] text-body">{partner.role}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default function RolloutPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [breadcrumb(PATH, "Rollout")] }} />
      <SitePage>
        <PageTop
          title="We build it into your company."
          lead="The team that makes AgenticOS builds your first agents, trains your people and hands it over. Or keeps running it for you."
          actions={
            <>
              <LinkButton href={vstorm.meeting}>Book a free call</LinkButton>
              <LinkButton href={vstorm.caseStudies} tone="line">
                Case studies
              </LinkButton>
            </>
          }
        >
          <ul className="mx-auto grid max-w-[760px] grid-cols-2 gap-2.5 px-1 desk:gap-[30px]">
            {vstorm.call.hosts.map((host, index) => (
              <li key={host.name} className={`card p-[7px] desk:p-3 ${index === 0 ? "-rotate-2" : "rotate-2"}`}>
                <img src={asset(host.photo)} alt="" className="block aspect-[1/1.08] w-full rounded-[20px] object-cover object-[50%_20%] desk:rounded-3xl" />
                <span className="px-2 pb-2.5 pt-3 desk:px-3.5 desk:pb-3.5 desk:pt-[18px]">
                  <b className="block text-[17px] leading-[1.2] tracking-[-0.02em] desk:text-[23px]">{host.name}</b>
                  <span className="text-[14px] text-body desk:text-[16px]">{host.role}</span>
                </span>
              </li>
            ))}
          </ul>
        </PageTop>
        <Phases />
        <Cases />
        <Company />
        <PayBand title="Small team? Start today." body="You don’t need a project to begin. We host a private AgenticOS for up to 50 people, for $29 a person each month." />
        <div className="section-end" />
      </SitePage>
    </>
  );
}
