"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { AGENTS, Character, type AgentIndex } from "@/components/shared/character";
import { useAutoplay } from "@/lib/use-autoplay";
import { useVisible } from "@/lib/use-visible";

export interface FolderTab {
  id: string;
  label: string;
  agent: AgentIndex;
  render: (running: boolean) => ReactNode;
}

/** One folder with several tabs. It takes the height of a single folder, however many tabs there are. */
export function TabFolder({ tabs, label, every, className = "" }: { tabs: readonly FolderTab[]; label: string; every?: number; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const visible = useVisible(box);
  const [seen, setSeen] = useState(false);
  const [current, choose] = useAutoplay({ count: tabs.length, every: every ?? 0, running: visible && every !== undefined, keep: true });
  const tab = tabs[current] ?? tabs[0];

  useEffect(() => {
    if (visible) setSeen(true);
  }, [visible]);

  useEffect(() => {
    const open = () => {
      const index = tabs.findIndex((entry) => `#${entry.id}` === window.location.hash);
      if (index >= 0) choose(index);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
    // The tabs of one folder never change while it is on the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function step(event: React.KeyboardEvent): void {
    const by = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (by === 0) return;
    event.preventDefault();
    event.stopPropagation();
    const next = (current + by + tabs.length) % tabs.length;
    choose(next);
    box.current?.querySelectorAll<HTMLElement>("[role=tab]")[next]?.focus();
  }

  if (tab === undefined) return null;
  return (
    <div ref={box} className={`folders tab-folder ${className}`} style={{ "--folder": AGENTS[tab.agent].color }}>
      {tabs.map((entry) => (
        <span key={entry.id} id={entry.id} aria-hidden className="folder-anchor" />
      ))}
      <div role="tablist" aria-label={label} onKeyDown={step} className="flex">
        {tabs.map((entry, index) => {
          const on = index === current;
          return (
            <button key={entry.id} type="button" role="tab" id={`${entry.id}-tab`} aria-selected={on} aria-controls={`${tabs[0]?.id}-panel`} tabIndex={on ? 0 : -1} data-top={on} onClick={() => choose(index)} className="folder folder-tab" style={{ "--folder": AGENTS[entry.agent].color }}>
              <span aria-hidden className="folder-peek">
                <span>
                  <Character agent={entry.agent} />
                </span>
              </span>
              <span className="folder-label">{entry.label}</span>
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`${tabs[0]?.id}-panel`} aria-labelledby={`${tab.id}-tab`} data-first={current === 0} data-last={current === tabs.length - 1} className="folder-body" onPointerDown={() => every !== undefined && choose(current)}>
        {seen || every === undefined ? tab.render(visible) : null}
      </div>
    </div>
  );
}
