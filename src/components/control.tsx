import { ArrowUpRight } from "lucide-react";
import { ApprovalPanel } from "@/components/approval-panel";
import { Reveal } from "@/components/ui";
import { controls, links } from "@/content";

export function Control() {
  return (
    <section id="control" className="bg-paper px-5 pb-24 md:px-8 md:pb-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="approval-board">
          <div className="approval-title">
            <h2>Decide what needs <span>your approval.</span></h2>
            <p>Choose which tools each agent can use, set a spending limit and require a person to approve sensitive actions.</p>
          </div>
          <ApprovalPanel />
        </div>

        <ul className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {controls.map((item) => (
            <li key={item.title}>
              <h3 className="text-[19px] font-extrabold tracking-[-0.02em]">{item.title}</h3>
              <p className="mt-1.5 text-pretty text-[16px] leading-relaxed text-muted">{item.body}</p>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14.5px] font-medium">
          {[
            { label: "Security and data flows", href: links.security },
            { label: "Data protection", href: links.dataProtection },
            { label: "Roles and permissions", href: links.permissions },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-ink-soft hover:text-ink"
            >
              {link.label} <ArrowUpRight className="size-3.5" />
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
