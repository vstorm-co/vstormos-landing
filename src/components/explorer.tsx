"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { EXPLORER_WINDOWS, WINDOW_WIDTH } from "@/components/explorer-windows";
import { Reveal, SectionHeading } from "@/components/ui";
import { explorer } from "@/content";
import "./demo.css";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const DWELL_MS = 7000;
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Scales a fixed-width drawn window down to the stage, so a phone shows the
 * same window as a laptop instead of a squeezed one.
 */
function Fit({ width, children }: { width: number; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ scale: number; height: number } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      if (outer.current === null || inner.current === null) return;
      const scale = Math.min(1, outer.current.clientWidth / width);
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
        style={{ width, transform: `translateX(-50%) scale(${box?.scale ?? 1})`, visibility: box === null ? "hidden" : undefined }}
      >
        {children}
      </div>
    </div>
  );
}

export function Explorer() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const visible = useInView(sectionRef, { amount: 0.35 });
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const running = auto && visible && !reduce && !hovered;
  useEffect(() => {
    const followTabLink = () => {
      const index = explorer.findIndex(item => "#platform-tab-" + item.id === location.hash);
      if (index < 0) return;
      setAuto(false);
      setActive(index);
      tabRefs.current[index]?.scrollIntoView({block:"nearest",inline:"center",behavior:"instant"});
      sectionRef.current?.scrollIntoView({block:"start",behavior:"instant"});
    };
    followTabLink();
    window.addEventListener("hashchange", followTabLink);
    return () => window.removeEventListener("hashchange", followTabLink);
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % explorer.length), DWELL_MS);
    return () => window.clearTimeout(timer);
  }, [active, running]);

  const choose = (index: number) => {
    setAuto(false);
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
  const interactive = ["agents", "tables", "control", "triggers", "computer"].includes(tab.id);

  return (
    <section id="platform" className="bg-paper px-5 pb-24 md:px-8 md:pb-32">
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          eyebrow="The platform"
          title="How teams use"
          muted="AgenticOS."
          body="Try the controls. Publish a change to an agent, move a lead to Won or review a draft before it goes out."
        />

        <Reveal className="mt-12 md:mt-16">
          <div ref={sectionRef} onFocusCapture={()=>setAuto(false)} onPointerDownCapture={()=>setAuto(false)} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} className="grid scroll-mt-24 min-w-0 grid-cols-1 gap-5 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-7">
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
                    <span className="font-mono text-[11px] text-faint">{String(index + 1).padStart(2, "0")}</span>
                    {item.tab}
                    {on && running ? (
                      <i key={`bar-${active}`} aria-hidden className="explorer-progress absolute bottom-0 left-0 h-0.5 bg-accent" style={{ animationDuration: `${DWELL_MS}ms` }} />
                    ) : null}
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
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={tab.id}
                  initial={reduce ? false : { opacity: 0, y: 6, scale: .976 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 1.015 }}
                  transition={{ duration: reduce ? 0 : 0.22, ease: EASE }}
                >
                  <div className="grid gap-6 p-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10 md:p-9">
                    <div>
                      <h3 className="display-tight text-balance text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-[1.1] text-ink">{tab.title}</h3>
                      <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted">{tab.body}</p>
                    </div>
                    <div className="flex flex-col justify-between gap-5">
                      <ul className="space-y-2.5">
                        {tab.points.map((point) => (
                          <li key={point} className="flex gap-2.5 text-[14.5px] leading-snug text-ink-soft">
                            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={2.4} />
                            {point}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={tab.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit items-center gap-1.5 text-[14px] font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
                      >
                        Read about {tab.tab.toLowerCase()} in the docs
                        <ArrowUpRight aria-hidden className="size-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="example-paper" data-window={tab.id}>
                    {tab.id === "tables" ? <Window /> : interactive ?
                      <div className="demo-live"><Window /></div> :
                      <Fit width={WINDOW_WIDTH[tab.id]}><Window /></Fit>}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
