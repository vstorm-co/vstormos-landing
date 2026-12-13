import { ArrowUpRight } from "lucide-react";

import { Eyebrow, Reveal } from "@/components/ui";
import { links, whatsNew } from "@/content";

export function News() {
  return (
    <section
      id="releases"
      aria-labelledby="news-title"
      className="bg-paper px-5 pb-24 md:px-8 md:pb-32"
    >
      <div className="mx-auto max-w-[1240px]">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <Eyebrow>Changelog</Eyebrow>
            <h2 id="news-title" className="display-tight mt-4 text-[clamp(2rem,4vw,3.75rem)] font-medium text-ink">
              Release highlights
            </h2>
          </div>
          <a
            href={links.releaseNotes}
            className="inline-flex items-center gap-1 pb-1 text-[15px] font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
          >
            All release notes <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </Reveal>
        <ul className="mt-8 border-y border-line-strong divide-y divide-line-strong md:mt-12">
          {whatsNew.map(({ version, date, title, body }, index) => (
            <li key={version}>
              <Reveal delay={index * 0.035} y={10}>
                <a
                  href={`${links.releaseNotes}#${version.replaceAll(".", "")}-${date}`}
                  className="group relative grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-2 py-6 text-ink hover:text-accent focus-visible:text-accent md:grid-cols-[6rem_1fr_1.4fr_auto] md:gap-x-8 md:py-7 lg:grid-cols-[8rem_1fr_1.3fr_auto]"
                >
                  <span className="font-mono text-[13px] text-muted group-hover:text-accent group-focus-visible:text-accent">
                    v{version}
                  </span>
                  <h3 className="col-span-2 text-pretty font-display text-[clamp(1.25rem,1.8vw,1.625rem)] font-medium leading-tight tracking-[-0.03em] md:col-span-1 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out-soft md:motion-safe:group-hover:translate-x-1.5">
                    {title}
                  </h3>
                  <p className="col-span-2 max-w-[56ch] text-pretty text-[15px] leading-relaxed text-muted md:col-span-1">
                    {body}
                  </p>
                  <ArrowUpRight
                    aria-hidden
                    strokeWidth={1.5}
                    className="col-start-2 row-start-1 size-5 md:col-start-4 md:size-6 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out-soft motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                  <span aria-hidden className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-accent group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out-soft" />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
