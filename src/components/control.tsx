import { ArrowUpRight } from "lucide-react";

import { ArtCard } from "@/components/art-card";

import { Reveal } from "@/components/ui";
import { controls, links } from "@/content";
import { asset } from "@/lib/site";

function ScreenCard({
  src,
  alt,
  title,
  body,
}: {
  src: string;
  alt: string;
  title: string;
  body: string;
}) {
  return (
    <article className="spotlight lift flex h-full flex-col overflow-hidden rounded-[24px] bg-card ring-1 ring-line">
      <div className="p-7 pb-0 md:p-8 md:pb-0">
        <h3 className="font-display text-[21px] font-medium tracking-[-0.02em]">
          {title}
        </h3>
        <p className="mt-2 max-w-[48ch] text-pretty text-[15px] leading-relaxed text-muted">
          {body}
        </p>
      </div>
      {/* Preserve the entire console window, without edge fades or enlarged crops. */}
      <div className="mx-7 mb-7 mt-7 overflow-hidden rounded-[14px] bg-[#f3f4f6] ring-1 ring-line md:mx-8 md:mb-8">
        <img
          src={asset(src)}
          alt={alt}
          loading="lazy"
          width={1600}
          height={1000}
          className="aspect-[16/10] w-full object-contain"
        />
      </div>
    </article>
  );
}

export function Control() {
  return (
    <section id="control" className="bg-paper px-5 pb-24 md:px-8 md:pb-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="relative isolate overflow-hidden rounded-[32px] bg-violet-deep px-7 py-12 text-white md:px-14 md:py-20">
          <img src={asset("/images/night-1600.webp")} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#120e2c] via-[#21174c]/90 to-[#4f3fd9]/20" />
          <div className="max-w-[690px] md:w-[68%]">
            <p className="font-mono text-[12px] uppercase tracking-[.09em] text-blob">Permissions and budgets</p>
            <h2 className="display-tight mt-6 text-balance text-[clamp(2.35rem,5.1vw,4.7rem)] leading-[1.01] font-medium">
              Your agents can work overnight. <span className="text-blob">You still decide.</span>
            </h2>
            <p className="mt-6 max-w-[49ch] text-pretty text-[17px] leading-relaxed text-white/85">
              Choose which tools each agent can use, set a spending limit and require a person to approve sensitive actions.
            </p>
          </div>
          <img alt="" width="550" height="550" src={asset("/images/blobby-a.webp")} loading="lazy" className="absolute top-1/2 right-[4%] hidden w-[26%] -translate-y-1/2 -rotate-12 md:block" />
        </div>

        <div className="rail sm:grid mt-5 gap-4 lg:grid-cols-2 lg:gap-5">
          <Reveal>
            <ScreenCard
              src="/screens/approvals.webp"
              alt="Approval decisions and history, showing which requests were approved, rejected or expired in a demo organization"
              title="A person decides what matters"
              body="Sensitive tools wait for approval. The run pauses, the request lands here, and the decision is recorded with who made it."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <ScreenCard
              src="/screens/spend.webp"
              alt="Spend over time and where the money went, by agent, with each agent’s share of the monthly budget"
              title="See what each run costs"
              body="Monthly budgets per agent and organization are checked before each model request, and every run records its tokens and cost."
            />
          </Reveal>
        </div>

        <div className="rail sm:grid mt-4 gap-4 sm:grid-cols-2 lg:mt-5 lg:grid-cols-3">
          {controls.map((item, index) => (
            <Reveal
              key={item.title}
              delay={(index % 3) * 0.06}
              className="h-full"
            >
              <ArtCard art={item.art} title={item.title} body={item.body} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14.5px] font-medium">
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
