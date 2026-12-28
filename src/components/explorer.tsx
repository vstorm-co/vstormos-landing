"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { EXPLORER_WINDOWS, WINDOW_WIDTH } from "@/components/explorer-windows";
import { Reveal, SectionHeading } from "@/components/ui";
import { explorer } from "@/content";
import "./demo.css";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** The largest a drawn window grows on a wide stage; its type is small at its own size. */
const MAX_SCALE = 1.2;

/** Shows a drawn window at its own width, larger when the stage has room, and lets it reflow on a phone. */
function Fit({ width, children }: { width: number; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ scale: number; height: number } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      if (outer.current === null || inner.current === null) return;
      const scale = Math.max(1, Math.min(MAX_SCALE, outer.current.clientWidth / width));
      setBox({ scale, height: inner.current.offsetHeight * scale });
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (outer.current !== null) observer.observe(outer.current);
    if (inner.current !== null) observer.observe(inner.current);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={outer} className="relative w-full" style={{ height: box?.height }}>
      <div
        ref={inner}
        className="absolute left-1/2 top-0 origin-top"
        style={{ width: `min(${width}px, 100%)`, transform: `translateX(-50%) scale(${box?.scale ?? 1})`, visibility: box === null ? "hidden" : undefined }}
      >
        {children}
      </div>
    </div>
  );
}

export function Explorer() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  useEffect(() => {
    const followTabLink = () => {
      const index = explorer.findIndex(item => "#platform-tab-" + item.id === location.hash);
      if (index < 0) return;
      setActive(index);
      tabRefs.current[index]?.scrollIntoView({block:"nearest",inline:"center",behavior:"instant"});
      sectionRef.current?.scrollIntoView({block:"start",behavior:"instant"});
    };
    followTabLink();
    window.addEventListener("hashchange", followTabLink);
    return () => window.removeEventListener("hashchange", followTabLink);
  }, []);

  const choose = (index: number) => {
    setActive(index);
    tabRefs.current[index]?.focus({ preventScroll: true });
    // Horizontal tabs on a phone: bring the chosen one into view without moving the page.
    tabRefs.current[index]?.scrollIntoView({ block: "nearest", inline: "center", behavior: reduce ? "auto" : "smooth" });
  };

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = explorer.length - 1;
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(next);
  };

  const tab = explorer[active];
  if (tab === undefined) return null;
  const Window = EXPLORER_WINDOWS[tab.id];
  const interactive = ["agents", "tables", "computer"].includes(tab.id);

  return (
    <section id="platform" className="bg-paper px-5 pb-24 md:px-8 md:pb-32">
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          eyebrow="The platform"
          title="How teams use"
          muted="AgenticOS."
          body="Pick an area to see how it looks. In some of them you can click around."
        />

        <Reveal className="mt-12 md:mt-16">
          <div ref={sectionRef} className="grid scroll-mt-24 min-w-0 grid-cols-1 gap-5 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-7">
            <div
              role="tablist"
              aria-label="Parts of AgenticOS"
              aria-orientation="vertical"
              onKeyDown={onKey}
              className="-mx-5 flex gap-1.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:-mx-8 md:px-8 lg:sticky lg:top-24 lg:mx-0 lg:flex-col lg:self-start lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {explorer.map((item, index) => {
                const on = index === active;
                return (
                  <button
                    key={item.id}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    id={`platform-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="platform-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => choose(index)}
                    className={`relative flex shrink-0 items-center gap-3 overflow-hidden whitespace-nowrap rounded-[14px] px-4 py-3 text-left text-[15px] font-medium tracking-[-0.01em] transition-colors ${
                      on ? "bg-card text-ink shadow-[0_6px_20px_-12px_rgba(22,20,31,0.25)] ring-1 ring-line" : "text-muted hover:bg-card/60 hover:text-ink"
                    }`}
                  >
                    {item.tab}
                  </button>
                );
              })}
            </div>

            <div
              id="platform-panel"
              role="tabpanel"
              aria-labelledby={`platform-tab-${tab.id}`}
              className="min-w-0 overflow-hidden rounded-[28px] bg-card ring-1 ring-line"
            >
              <div key={tab.id} className="explorer-view">
                <div className="p-6 pb-2 md:p-9 md:pb-2">
                  <h3 className="display-tight text-balance text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-[1.1] text-ink">{tab.title}</h3>
                  <p className="mt-3 max-w-[62ch] text-pretty text-[16px] leading-relaxed text-muted">
                    {tab.body}{" "}
                    <a
                      href={tab.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
                    >
                      Read more
                      <ArrowUpRight aria-hidden className="size-3.5" />
                    </a>
                  </p>
                </div>

                <div className="example-paper" data-window={tab.id}>
                  {tab.id === "tables" ? <Window /> : interactive ?
                    <div className="demo-live"><Window /></div> :
                    <Fit width={WINDOW_WIDTH[tab.id]}><Window /></Fit>}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
