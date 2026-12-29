import { Plus } from "lucide-react";
import type { ReactNode } from "react";

import { DotsBackdrop } from "@/components/scenes/fluid-scene";
import { Character, type AgentIndex } from "@/components/shared/character";

export function SectionHead({ title, lead, as: Heading = "h2" }: { title: ReactNode; lead?: ReactNode; as?: "h1" | "h2" }) {
  return (
    <div className="title-group mx-auto mb-[30px] flex max-w-[840px] flex-col items-center gap-3.5 text-center desk:mb-[58px] desk:gap-[18px]">
      <Heading className="title">{title}</Heading>
      {lead ? <p className="lead text-balance">{lead}</p> : null}
    </div>
  );
}

export function Section({ id, title, lead, children, className = "" }: { id?: string; title?: ReactNode; lead?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="wrap">
        {title ? <SectionHead title={title} lead={lead} /> : null}
        {children}
      </div>
    </section>
  );
}

/** The first block of a subpage: its title, one sentence, the actions, then a picture of the thing itself. */
export function PageTop({ title, lead, actions, children }: { title: ReactNode; lead: ReactNode; actions?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative pt-10 desk:pt-[88px]">
      <DotsBackdrop />
      <div className="wrap relative">
        <div className="mx-auto mb-9 flex max-w-[1000px] flex-col items-center gap-4 text-center desk:mb-16 desk:gap-6">
          <h1 className="display">{title}</h1>
          <p className="lead text-balance">{lead}</p>
          {actions ? <Actions>{actions}</Actions> : null}
        </div>
        {children}
      </div>
    </section>
  );
}

export function Actions({ children }: { children: ReactNode }) {
  return <div className="flex w-full flex-col justify-center gap-3 max-desk:max-w-[400px] desk:w-auto desk:flex-row desk:flex-wrap">{children}</div>;
}

/** A card with a scene on top and what it means underneath. `color` fills the whole card. */
export function SceneCard({ span, title, body, color, children }: { span: string; title: string; body: string; color?: string; children: ReactNode }) {
  return (
    <div className={`card ${span}`} style={{ background: color }}>
      <div className="relative flex flex-1 flex-col justify-center px-4 pb-1 pt-[18px] desk:min-h-[330px] desk:px-[30px] desk:pb-0 desk:pt-[30px]">{children}</div>
      <div className="px-5 pb-6 pt-[18px] desk:px-8 desk:pb-8 desk:pt-6">
        <h3 className="heading">{title}</h3>
        <p className={`mt-[7px] max-w-[480px] text-pretty text-[16.5px] leading-[1.45] ${color ? "text-ink/85" : "text-body"}`}>{body}</p>
      </div>
    </div>
  );
}

export type QuestionItem = { readonly q: string; readonly a: string };

export function Questions({ items, title = "Good questions.", agent = 3 }: { items: readonly QuestionItem[]; title?: string; agent?: AgentIndex }) {
  return (
    <section id="questions" className="section">
      <div className="wrap grid gap-[26px] desk:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] desk:items-start desk:gap-20">
        <div className="flex items-end justify-between gap-4 desk:sticky desk:top-[130px] desk:block">
          <h2 className="title">{title}</h2>
          <span aria-hidden className="bob block w-[84px] flex-none desk:mt-10 desk:w-[210px]">
            <Character agent={agent} />
          </span>
        </div>
        <div className="faq">
          {items.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <Plus aria-hidden className="size-5" strokeWidth={2.2} />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
