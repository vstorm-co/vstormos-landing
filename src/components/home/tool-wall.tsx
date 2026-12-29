"use client";

import { ArrowUp } from "lucide-react";
import { useRef } from "react";

import { ServiceIcon, type LogoName } from "@/components/brand-icon";
import { Scene } from "@/components/scenes/scene";
import { Blob } from "@/components/shared/character";
import { SectionHead } from "@/components/shared/section";
import { useAutoplay } from "@/lib/use-autoplay";
import { useVisible } from "@/lib/use-visible";

const REQUESTS: readonly { logo: LogoName; ask: string }[] = [
  { logo: "notion", ask: "Find the renewal terms in our project brief." },
  { logo: "slack", ask: "Summarize last night’s support handover." },
  { logo: "hubspot", ask: "Which deals need a follow-up this week?" },
  { logo: "github", ask: "What changed since the last release?" },
  { logo: "jira", ask: "Which blockers are still open this sprint?" },
  { logo: "shopify", ask: "Which orders are waiting for shipment?" },
];

export function ToolWall() {
  const box = useRef<HTMLDivElement>(null);
  const visible = useVisible(box);
  const [current, choose] = useAutoplay({ count: REQUESTS.length, every: 3600, running: visible });
  const request = REQUESTS[current] ?? REQUESTS[0];

  return (
    <section className="section">
      <div className="wrap">
        <SectionHead title="Ask it in the tools you have." lead="Over 4,700 apps and services to connect. Ask in plain words." />
      </div>
      <Scene name="orbit" crop={[0, 200, 1280, 545]} phone={[230, 190, 820, 560]} className="mx-auto max-w-[1440px] desk:-mt-8" />
      <div ref={box} className="relative z-10 mx-auto w-[calc(100%-28px)] max-w-[760px] rounded-[28px] bg-white py-4 pl-[18px] pr-3 shadow-[0_0_0_1px_rgb(12_14_20/0.08),0_40px_80px_-28px_rgb(12_14_20/0.45)] desk:rounded-[38px] desk:py-6 desk:pl-[30px] desk:pr-5">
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
    </section>
  );
}
