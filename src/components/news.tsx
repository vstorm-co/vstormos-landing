import { ArrowUpRight, Bell, FileSearch, MessagesSquare, PenTool, UsersRound, MessageCircle, type LucideIcon } from "lucide-react";

import { Reveal } from "@/components/ui";
import { links, whatsNew } from "@/content";

const ICONS: readonly LucideIcon[] = [UsersRound, MessagesSquare, PenTool, FileSearch, Bell, MessageCircle];

/** What shipped in the latest week of releases, straight under the hero so news is the second thing a visitor reads. */
export function News() {
  return (
    <section
      aria-labelledby="news-title"
      className="relative z-40 -mt-7 rounded-t-[28px] bg-paper px-5 pb-6 pt-10 md:-mt-9 md:rounded-t-[36px] md:px-8 md:pt-14"
    >
      <div className="mx-auto max-w-[1240px]">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 id="news-title" className="font-display text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium tracking-[-0.025em] text-ink">
            New this week <span className="text-muted">· ten releases, v1.112 to v1.120</span>
          </h2>
          <a
            href={links.releaseNotes}
            className="inline-flex items-center gap-1 text-[14px] font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
          >
            All release notes <ArrowUpRight aria-hidden className="size-3.5" />
          </a>
        </Reveal>
        <ul className="-mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-6">
          {whatsNew.map((item, index) => {
            const Icon = ICONS[index] ?? Bell;
            return (
              <li key={item.title} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto">
                <Reveal delay={index * 0.05} className="h-full">
                  <div className="lift flex h-full flex-col gap-2 rounded-[20px] bg-card p-5 ring-1 ring-line">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex size-9 items-center justify-center rounded-[11px] bg-[#eef0ff] text-accent">
                        <Icon aria-hidden className="size-[18px]" strokeWidth={1.9} />
                      </span>
                      <span className="font-mono text-[11px] text-faint">v{item.version}</span>
                    </div>
                    <h3 className="mt-1 text-pretty font-display text-[16px] font-medium leading-snug tracking-[-0.015em] text-ink">{item.title}</h3>
                    <p className="text-pretty text-[13.5px] leading-snug text-muted">{item.body}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
