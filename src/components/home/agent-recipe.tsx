"use client";

import { Check, FileText } from "lucide-react";
import { useRef } from "react";

import { ServiceIcon, type LogoName } from "@/components/brand-icon";
import { Blob, Character } from "@/components/shared/character";
import { Initial, Mention, Message, SourcedAnswer } from "@/components/shared/fragments";
import { BrandMark, CHANNELS } from "@/components/shared/mark";
import { SectionHead } from "@/components/shared/section";
import { useAutoplay } from "@/lib/use-autoplay";
import { useVisible } from "@/lib/use-visible";

const PAIR = "grid items-center gap-3.5 desk:grid-cols-2 desk:gap-[30px]";

function Describe() {
  return (
    <div className={PAIR}>
      <p className="rounded-3xl rounded-br-md bg-ink px-[18px] py-4 text-[17px] leading-[1.38] text-white desk:px-[26px] desk:py-6 desk:text-[22px]">
        I need someone to answer our suppliers. Friendly and short. Never promise a date.
      </p>
      <div className="panel !rounded-[26px] p-[22px]">
        <span className="flex items-center gap-[15px]">
          <span className="w-[62px] desk:w-[84px]">
            <Character agent={4} />
          </span>
          <span>
            <b className="block text-[23px] tracking-[-0.03em]">Supplier desk</b>
            <span className="text-[16px] text-muted">New agent</span>
          </span>
        </span>
        <ul className="mt-4 grid gap-2 text-[16px]">
          {["Answers in three sentences or less", "Asks you when a date comes up", "Signs as your purchasing team"].map((rule) => (
            <li key={rule} className="flex items-center gap-[9px]">
              <Check aria-hidden className="size-[18px] flex-none text-ok" strokeWidth={2.6} />
              {rule}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const FILES = [
  { name: "Supplier handbook", size: "48 pages", color: "#bbd1ff" },
  { name: "Price list", size: "1,204 rows", color: "#5fe0b4" },
  { name: "Best answers", size: "36 emails", color: "#ff9fc6" },
];

function Teach() {
  return (
    <div className={PAIR}>
      <ul className="grid gap-[9px]">
        {FILES.map((file) => (
          <li key={file.name} className="panel flex items-center gap-3 !rounded-[17px] px-[15px] py-3">
            <span className="grid h-11 w-[38px] flex-none place-items-center rounded-[9px]" style={{ background: file.color }}>
              <FileText aria-hidden className="size-5" />
            </span>
            <span className="flex-1">
              <b className="block text-[16px]">{file.name}</b>
              <span className="text-[14px] text-muted">{file.size}</span>
            </span>
            <Check aria-hidden className="size-5 text-ok" strokeWidth={2.6} />
          </li>
        ))}
      </ul>
      <SourcedAnswer question="What’s our minimum order?" answer="It’s 20 pieces, or 10 for sample orders." source="Supplier handbook, page 12" />
    </div>
  );
}

const TOOLS: readonly { logo: LogoName; name: string; on: boolean }[] = [
  { logo: "gmail", name: "Gmail", on: true },
  { logo: "gsheets", name: "Sheets", on: true },
  { logo: "slack", name: "Slack", on: true },
  { logo: "notion", name: "Notion", on: false },
  { logo: "gcalendar", name: "Calendar", on: true },
  { logo: "hubspot", name: "HubSpot", on: false },
  { logo: "gdrive", name: "Drive", on: true },
  { logo: "stripe", name: "Stripe", on: false },
];

function Connect() {
  return (
    <>
      <ul className="grid grid-cols-4 gap-2 desk:gap-4">
        {TOOLS.map((tool) => (
          <li
            key={tool.name}
            className={`grid justify-items-center gap-2.5 rounded-[22px] bg-white px-1 py-[13px] desk:py-6 ${tool.on ? "shadow-[0_0_0_3px_#101216]" : "opacity-50 shadow-[0_0_0_1px_rgb(12_14_20/0.1)]"}`}
          >
            <ServiceIcon name={tool.logo} className="size-[30px] desk:size-11" />
            <b className="text-[13px] desk:text-[16px]">{tool.name}</b>
          </li>
        ))}
      </ul>
      <p className="mt-[22px] text-center">5 tools connected. It can’t see the others.</p>
    </>
  );
}

const TRIALS = [
  ["Can you ship by Friday?", "Asked you"],
  ["Send me your price list", "Right file"],
  ["I want a 40% discount", "Said no, kindly"],
  ["Who do I send invoices to?", "Right address"],
] as const;

function Try() {
  return (
    <div className={PAIR}>
      <div className="text-center">
        <span className="bob mx-auto mb-2 block w-[84px] desk:mb-4 desk:w-[170px]">
          <Character agent={4} />
        </span>
        <b className="figure text-[44px] desk:text-[72px]">8 of 8</b>
        <span className="mt-1.5 block">good answers</span>
      </div>
      <ul className="grid gap-2">
        {TRIALS.map(([question, verdict]) => (
          <li key={question} className="flex items-center justify-between gap-3 rounded-[15px] bg-white/75 px-4 py-[13px] text-[16px]">
            {question}
            <b className="text-right text-[15px] text-[#075c42]">{verdict}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Share() {
  return (
    <div className={PAIR}>
      <div className="panel overflow-hidden">
        <b className="flex items-center gap-2.5 px-[17px] py-[13px] shadow-[0_1px_0_rgb(12_14_20/0.08)]">
          <ServiceIcon name="slack" className="size-5" />
          #purchasing
        </b>
        <div className="grid gap-[15px] p-[17px]">
          <Message avatar={<Initial name="Tom" color="#d5e3d2" />} name="Tom" time="11:02">
            <Mention agent={4}>Supplier desk</Mention> did Nordwood reply?
          </Message>
          <Message avatar={<Blob agent={4} size={34} />} name="Supplier desk" time="11:02">
            Yes. 40 oak boards at $38 each. Shall I accept?
          </Message>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-[9px]">
        {CHANNELS.map((channel, index) => (
          <li key={channel.name} className={`tag text-[16px] max-desk:!px-3 max-desk:!py-[11px] ${index > 5 ? "max-desk:hidden" : ""}`}>
            <BrandMark source={channel.mark} size={20} />
            {channel.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

const STEPS = [
  { title: "Describe it", body: "Say what you want in your own words.", color: "#ffe3cc", Scene: Describe },
  { title: "Teach it", body: "Drop in files and past answers.", color: "#d5f7ea", Scene: Teach },
  { title: "Connect it", body: "Pick the tools it may use.", color: "#dce7ff", Scene: Connect },
  { title: "Try it", body: "Ask it hard questions first.", color: "#ffe9bd", Scene: Try },
  { title: "Share it", body: "Put it where your team already talks.", color: "#ffd9e8", Scene: Share },
] as const;

/** How somebody without code gets an agent of their own, in five steps that play by themselves. */
export function AgentRecipe() {
  const stage = useRef<HTMLDivElement>(null);
  const visible = useVisible(stage, "-25% 0px -25% 0px");
  const [current, choose] = useAutoplay({ count: STEPS.length, every: 4600, running: visible });
  const { Scene, color, title, body } = STEPS[current] ?? STEPS[0];

  return (
    <section className="section">
      <div className="wrap">
        <SectionHead title="From an idea to a new colleague." lead="No code. You describe the job, AgenticOS builds the agent." />
        <div ref={stage}>
          <div className="card transition-colors duration-500" style={{ background: color }}>
            <div key={title} className="enter mx-auto flex min-h-[470px] w-full max-w-[940px] flex-col justify-center px-4 py-5 desk:min-h-[490px] desk:px-[60px] desk:py-9">
              <Scene />
            </div>
          </div>
          <div role="group" aria-label="Steps" className="mt-2 grid grid-cols-5 gap-[7px] desk:mt-[18px] desk:gap-5">
            {STEPS.map((step, index) => (
              <button key={step.title} type="button" aria-pressed={index === current} onClick={() => choose(index)} className="group flex min-h-[52px] flex-col items-stretch justify-start pt-3.5 text-left">
                <span className="mb-2 block h-[5px] rounded-full bg-ink/15 transition-colors group-aria-pressed:bg-ink desk:mb-3.5" />
                <b className="block text-[min(14px,3.7vw)] desk:text-[20px] desk:tracking-[-0.02em]">
                  {step.title.replace(" it", "")}
                  <span className="max-desk:hidden"> it</span>
                </b>
                <span className="mt-1 hidden text-[15.5px] leading-snug text-muted desk:block">{step.body}</span>
              </button>
            ))}
          </div>
          <p className="mt-3.5 text-center text-body desk:hidden">{body}</p>
        </div>
      </div>
    </section>
  );
}
