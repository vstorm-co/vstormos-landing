import { ArrowUpRight, Check } from "lucide-react";

import { Reveal, SectionHeading } from "@/components/ui";
import { comparison, links, setups } from "@/content";


export function Ownership() {
  return (
    <section id="ownership" className="bg-paper px-5 pb-24 md:px-8 md:pb-32">
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          eyebrow="Deployment"
          title="Choose where your"
          muted="agents run."
          body="Run AgenticOS on your infrastructure under Apache 2.0. Choose which services can process your company data."
        />

        <div className="rail sm:grid mt-12 gap-4 md:grid-cols-2 md:gap-5">
          {setups.map((setup, index) => {
            const night = index === 1;
            return (
              <Reveal key={setup.title} delay={index * 0.08} className="h-full">
                <article className="model-route flex h-full flex-col overflow-hidden rounded-[26px] bg-white ring-1 ring-line">
                  <div className="route-map" data-local={night}>
                    <div className="route-frame">
                      <span>Your servers</span>
                      <b>AgenticOS</b>
                      <i aria-hidden><i/></i>
                      <b>{night ? "Local model" : "Cloud model"}</b>
                    </div>
                  </div>
                  <div className="p-6 md:p-8">
                    <h3 className="display-tight text-[clamp(1.5rem,2.2vw,1.9rem)] font-medium">{setup.title}</h3>
                    <p className="mt-2.5 text-pretty text-[15px] leading-relaxed text-muted">{setup.body}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {setup.tags.map((tag) => (
                        <li key={tag} className="mr-3 border-b border-line pb-1 text-[13px] font-medium text-ink-soft">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.05} className="mt-5">
          <ul className="rail sm:grid gap-2 md:hidden">
            {comparison.map((row) => (
              <li key={row.name} className={`rounded-[18px] p-5 ring-1 ${row.own ? "bg-blob/30 ring-blob" : "bg-card ring-line"}`}>
                <p className="flex items-center gap-2 font-semibold text-ink">
                  {row.own ? <Check className="size-4 text-ok" strokeWidth={3} /> : null}
                  {row.name}
                </p>
                <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[14px]">
                  <dt className="text-faint">Runs</dt>
                  <dd className={row.own ? "font-medium text-ink" : "text-muted"}>{row.where}</dd>
                  <dt className="text-faint">Source</dt>
                  <dd className={row.own ? "font-medium text-ink" : "text-muted"}>{row.source}</dd>
                  <dt className="text-faint">Models</dt>
                  <dd className={row.own ? "font-medium text-ink" : "text-muted"}>{row.models}</dd>
                </dl>
              </li>
            ))}
          </ul>
          <div className="hidden overflow-hidden rounded-[24px] bg-card ring-1 ring-line md:block">
            <table className="w-full text-left text-[15px]">
              <caption className="sr-only">AgenticOS compared with ChatGPT Enterprise, Copilot Studio, Dify and n8n</caption>
              <thead>
                <tr className="border-b border-line text-[12.5px] uppercase tracking-[0.06em] text-faint">
                  <th scope="col" className="px-7 py-4 font-mono font-medium">Product</th>
                  <th scope="col" className="px-4 py-4 font-mono font-medium">Where it runs</th>
                  <th scope="col" className="px-4 py-4 font-mono font-medium">Source</th>
                  <th scope="col" className="px-7 py-4 font-mono font-medium">Models</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.name} className={`border-b border-line last:border-0 ${row.own ? "bg-blob/25" : ""}`}>
                    <th scope="row" className="px-7 py-4 font-semibold text-ink">
                      <span className="inline-flex items-center gap-2">
                        {row.own ? <Check className="size-4 text-ok" strokeWidth={3} /> : null}
                        {row.name}
                      </span>
                    </th>
                    <td className={`px-4 py-4 ${row.own ? "font-medium text-ink" : "text-muted"}`}>{row.where}</td>
                    <td className={`px-4 py-4 ${row.own ? "font-medium text-ink" : "text-muted"}`}>{row.source}</td>
                    <td className={`px-7 py-4 ${row.own ? "font-medium text-ink" : "text-muted"}`}>{row.models}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-[14px] text-muted">
            Each cell comes from the vendor’s own pages.{" "}
            <a href={links.comparison} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 font-medium text-ink-soft hover:text-ink">
              Every comparison, in detail <ArrowUpRight className="size-3.5" />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
