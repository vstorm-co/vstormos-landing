"use client";

import { ArrowUp } from "lucide-react";
import { useRef } from "react";

import { ServiceIcon, type LogoName } from "@/components/brand-icon";
import { Blob } from "@/components/shared/character";
import { SectionHead } from "@/components/shared/section";
import { useAutoplay } from "@/lib/use-autoplay";
import { useVisible } from "@/lib/use-visible";

const ROWS: readonly (readonly LogoName[])[] = [
  ["slack", "notion", "gmail", "figma", "github", "hubspot", "gdrive", "linear"],
  ["teams", "jira", "stripe", "airtable", "gsheets", "intercom", "shopify", "asana"],
  ["confluence", "gcalendar", "zendesk", "dropbox", "onedrive", "postgres", "monday", "telegram"],
];

const REQUESTS: readonly { logo: LogoName; ask: string }[] = [
  { logo: "notion", ask: "Find the renewal terms in our project brief." },
  { logo: "slack", ask: "Summarize last night’s support handover." },
  { logo: "hubspot", ask: "Which deals need a follow-up this week?" },
  { logo: "github", ask: "What changed since the last release?" },
  { logo: "jira", ask: "Which blockers are still open this sprint?" },
  { logo: "shopify", ask: "Which orders are waiting for shipment?" },
];

function Row({ logos, back = false, seconds }: { logos: readonly LogoName[]; back?: boolean; seconds: number }) {
  return (
    <div className={`marquee ${back ? "marquee-back" : ""}`} style={{ "--speed": `${seconds}s` }}>
      {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
        <span key={index} className="mr-3 grid size-[70px] flex-none place-items-center rounded-[28%] bg-white shadow-[0_0_0_1px_rgb(12_14_20/0.05),0_16px_28px_-20px_rgb(12_14_20/0.4)] desk:mr-[22px] desk:size-[104px]">
          <ServiceIcon name={logo} className="size-8 desk:size-12" />
        </span>
      ))}
    </div>
  );
}

export function ToolWall() {
  const box = useRef<HTMLDivElement>(null);
  const visible = useVisible(box);
  const [current, choose] = useAutoplay({ count: REQUESTS.length, every: 3600, running: visible });
  const request = REQUESTS[current] ?? REQUESTS[0];
  const [first, second, third] = ROWS;

  return (
    <section className="section">
      <div className="wrap">
        <SectionHead title="Ask it in the tools you have." lead="Over 4,700 apps and services to connect. Ask in plain words." />
      </div>
      <div aria-hidden className="fade-edges grid gap-3 pb-3 desk:gap-[22px]">
        <Row logos={first ?? []} seconds={50} />
        <Row logos={second ?? []} seconds={64} back />
      </div>
      <div ref={box} className="relative z-10 mx-auto -my-8 w-[calc(100%-28px)] max-w-[760px] rounded-[28px] bg-white py-4 pl-[18px] pr-3 shadow-[0_0_0_1px_rgb(12_14_20/0.08),0_40px_80px_-28px_rgb(12_14_20/0.45)] desk:-my-12 desk:rounded-[38px] desk:py-6 desk:pl-[30px] desk:pr-5">
        <p key={request?.ask} className="enter flex min-h-[52px] items-center gap-3 text-[20px] font-semibold leading-[1.2] tracking-[-0.03em] desk:min-h-11 desk:gap-4 desk:text-[29px]">
          {request ? <ServiceIcon name={request.logo} className="size-[26px] flex-none desk:size-[34px]" /> : null}
          {request?.ask}
        </p>
        <div className="mt-2.5 flex items-center justify-between desk:mt-[18px]">
          <span className="flex items-center gap-2.5 text-[16px] text-muted">
            <Blob agent={0} size={30} />
            Analyst
          </span>
          <button type="button" onClick={() => choose((current + 1) % REQUESTS.length)} aria-label="Show another request" className="grid size-[50px] place-items-center rounded-full bg-ink text-white">
            <ArrowUp aria-hidden className="size-[22px]" strokeWidth={2.4} />
          </button>
        </div>
      </div>
      <div aria-hidden className="fade-edges pb-3 pt-3">
        <Row logos={third ?? []} seconds={56} />
      </div>
    </section>
  );
}
