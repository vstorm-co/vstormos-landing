import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";

import { Reveal, SplitHeading } from "@/components/ui";
import { links, useCases } from "@/content";
import { asset } from "@/lib/site";

export function UseCases() {
  return (
    <section id="use-cases" className="studio-panel">
      <div className="mx-auto max-w-[1240px]">
        <SplitHeading
          eyebrow="Use cases"
          title="Start with one task"
          muted="your team repeats."
          body="Pick a task your team knows well. Each of the 30 tutorials includes an example, setup steps, a prompt and a way to check the result."
        />

        <div className="guide-shelf">
          {useCases.map((group, index) => (
            <Reveal key={group.team} delay={(index % 3) * 0.07}>
              <details className="guide-folder" name="tutorial-category">
                <summary>
                  <img
                    src={asset("/crew/" + group.scene + ".webp")}
                    alt=""
                    width={128}
                    height={112}
                    loading="lazy"
                  />
                  <span>
                    {group.team}
                    <small>{group.count} tutorials</small>
                  </span>
                  <ChevronDown size={18} aria-hidden />
                </summary>
                <ul className="flex flex-1 flex-col divide-y divide-line border-t border-line">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link flex items-center justify-between gap-3 py-3.5"
                      >
                        <span>
                          <span className="block text-[14.5px] font-medium leading-snug text-ink group-hover/link:text-violet">
                            {item.title}
                          </span>
                          <span className="mt-0.5 block text-[13px] text-muted">{item.body}</span>
                        </span>
                        <ArrowRight className="size-4 shrink-0 text-faint transition-[transform,color] group-hover/link:translate-x-0.5 group-hover/link:text-ink" />
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-col items-center gap-3 text-center">
          <a
            href={asset("/use-cases/")}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[14.5px] font-medium text-white"
          >
            Explore four product examples <ArrowRight aria-hidden className="size-4" />
          </a>
          <a
            href={links.useCases}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-1.5 rounded-full bg-card px-5 text-[14.5px] font-medium text-ink ring-1 ring-line-strong transition-colors hover:ring-ink/40"
          >
            All 30 tutorials <ArrowUpRight className="size-4" />
          </a>
          <p className="max-w-[60ch] text-[13px] text-faint">
            The maintainers provide a reference run for each tutorial.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
