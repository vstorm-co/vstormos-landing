import type { ReactNode } from "react";

import { asset } from "@/lib/site";

const objects = {
  code_execution: "sandbox",
  context: "knowledge",
  subagents: "subagents",
  web_fetch: "browser_use",
  tool_search: "works",
  planning: "server",
  skills: "guardrails",
} as const;

export function ArtCard({
  art,
  badge,
  title,
  body,
  children,
  className = "",
}: {
  art: keyof typeof objects;
  badge?: ReactNode;
  title: ReactNode;
  body?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`spotlight lift group flex h-full flex-col overflow-hidden rounded-[22px] bg-card ring-1 ring-line ${className}`}
    >
      <div className="guide-model">
        <img src={asset(`/crew/${objects[art]}.webp`)} alt="" loading="lazy" width={360} height={308} />
        {badge ? (
          <span className="absolute left-5 top-4 text-[14px] font-bold text-ink-soft">{badge}</span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[19px] font-medium tracking-[-0.02em] text-ink">{title}</h3>
        {body ? <p className="mt-1.5 text-pretty text-[14.5px] leading-relaxed text-muted">{body}</p> : null}
        {children}
      </div>
    </article>
  );
}
