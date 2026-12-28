"use client";

import { useState } from "react";

import { Section } from "@/components/shared/section";
import { asset } from "@/lib/site";

const SHOTS = [
  { file: "highlight-subagents", tab: "Teamwork", title: "Agents that hand work to each other", body: "A lead agent splits the task, asks its colleagues and writes up what they found." },
  { file: "highlight-browser", tab: "Browser", title: "A real browser, right in the chat", body: "Watch it click through sites and take over when a sign-in needs you." },
  { file: "highlight-builder-test", tab: "Builder", title: "Build and test in one window", body: "Write what the agent should do and try it before you publish." },
  { file: "highlight-app", tab: "Apps", title: "Turn an answer into an app", body: "Share a calculator or a report with a link. It keeps its history." },
  { file: "highlight-workflows", tab: "Workflows", title: "Draw the steps, let it run", body: "Connect tools, agents and approvals on one canvas." },
  { file: "highlight-tables", tab: "Tables", title: "One place for structured work", body: "People, agents and workflows read and write the same records." },
] as const;

export function ProductShots() {
  const [current, setCurrent] = useState(0);
  const shot = SHOTS[current] ?? SHOTS[0];

  return (
    <Section title="Have a look inside.">
      <div role="group" aria-label="Screens" className="-mx-[18px] mb-5 flex gap-2 overflow-x-auto px-[18px] pb-1 [scrollbar-width:none] tab:mx-0 tab:justify-center tab:px-0 desk:mb-8">
        {SHOTS.map((item, index) => (
          <button key={item.file} type="button" className="chip flex-none" aria-pressed={index === current} onClick={() => setCurrent(index)}>
            {item.tab}
          </button>
        ))}
      </div>
      <figure key={shot.file} className="enter">
        <div className="card !rounded-3xl p-2 desk:!rounded-[34px] desk:p-3.5">
          <img src={asset(`/screens/${shot.file}.webp`)} width={2400} height={1500} alt={shot.title} loading="lazy" className="block h-auto w-full rounded-[17px] desk:rounded-[22px]" />
        </div>
        <figcaption className="mt-6 text-center">
          <h3 className="heading">{shot.title}</h3>
          <p className="mx-auto mt-1.5 max-w-[520px] text-body">{shot.body}</p>
        </figcaption>
      </figure>
      <p className="mt-3.5 text-center text-[15px] text-muted">Real product screens with sample data.</p>
    </Section>
  );
}
