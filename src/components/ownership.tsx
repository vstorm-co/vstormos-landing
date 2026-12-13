import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { ModelLocation } from "@/components/model-location";
import { Reveal } from "@/components/ui";
import { comparison, links } from "@/content";

export function Ownership() {
  return (
    <section id="ownership" className="studio-panel" aria-labelledby="location-title">
      <Reveal className="mx-auto max-w-[1240px]">
        <ModelLocation />
        <details className="comparison-fold">
          <summary>Compare deployment options <ChevronDown size={18} aria-hidden /></summary>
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
        </details>
      </Reveal>
    </section>
  );
}
