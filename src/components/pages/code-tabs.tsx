"use client";

import { useState } from "react";

export interface CodeTab {
  name: string;
  code: string;
  caption?: string;
}

/** Real files behind tabs. */
export function CodeTabs({ tabs, label, className = "" }: { tabs: readonly CodeTab[]; label: string; className?: string }) {
  const [current, setCurrent] = useState(0);
  const tab = tabs[current];
  return (
    <div className={`rounded-[28px] bg-ink p-4 text-left text-white desk:p-[26px] ${className}`}>
      <div role="group" aria-label={label} className="mb-5 flex gap-2 overflow-x-auto [scrollbar-width:none]">
        {tabs.map((item, index) => (
          <button key={item.name} type="button" aria-pressed={index === current} onClick={() => setCurrent(index)} className="min-h-11 flex-none rounded-full bg-white/12 px-4 text-[15px] font-semibold transition-colors aria-pressed:bg-white aria-pressed:text-ink">
            {item.name}
          </button>
        ))}
      </div>
      <pre className="code px-1 desk:px-2.5">{tab?.code}</pre>
      {tab?.caption ? <p className="mt-5 px-1 text-[16px] leading-normal text-white/80 desk:px-2.5">{tab.caption}</p> : null}
    </div>
  );
}
