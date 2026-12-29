import { ArrowDown, Check } from "lucide-react";

import type { Comparison } from "@/compare";
import { comparisons } from "@/compare";
import { Logo } from "@/components/logo";
import { scenesFor } from "@/components/pages/difference-scene";
import { Character, type AgentIndex } from "@/components/shared/character";
import { PayButton, SelfHostButton } from "@/components/shared/links";
import { BrandMark } from "@/components/shared/mark";
import { Section } from "@/components/shared/section";
import { cloud } from "@/content";
import { asset } from "@/lib/site";
import { FEATURED_RIVALS, RIVAL_GROUPS, rivalMarks } from "@/rivals";

function Marks({ slug, size }: { slug: string; size: number }) {
  return (
    <span className="flex flex-none items-center gap-1.5">
      {rivalMarks(slug).map((mark, index) => (
        <BrandMark key={index} source={mark} size={size} />
      ))}
    </span>
  );
}

function nameOf(slug: string): string {
  const item = comparisons.find((comparison) => comparison.slug === slug);
  if (item === undefined) throw new Error(`rivals.ts names a comparison that does not exist: ${slug}`);
  return item.name;
}

const OURS = { name: "AgenticOS", runsOn: "Your server, or one we run for you", licence: "Apache-2.0", models: "28 providers, including local models" };

/** Six products side by side: where they run, under which licence, on which models. */
export function QuickTable() {
  const rows = [{ ...OURS, slug: null }, ...FEATURED_RIVALS];
  return (
    <div className="card p-2.5 desk:p-4">
      <div aria-hidden className="hidden grid-cols-[1.15fr_1.15fr_1fr_1.15fr] gap-6 px-[30px] pb-2.5 pt-5 text-[15px] font-semibold text-muted desk:grid">
        <span />
        <span>Where it runs</span>
        <span>Licence</span>
        <span>Models</span>
      </div>
      <ul>
        {rows.map((row) => (
          <li key={row.name} className={`rounded-[22px] px-4 py-5 desk:grid desk:grid-cols-[1.15fr_1.15fr_1fr_1.15fr] desk:items-center desk:gap-6 desk:px-[30px] ${row.slug === null ? "bg-mint font-semibold desk:py-7" : ""}`}>
            <span className="flex items-center gap-3 text-[20px] font-semibold tracking-[-0.02em]">
              {row.slug === null ? (
                <span aria-hidden className="w-9">
                  <Character agent={0} />
                </span>
              ) : (
                <Marks slug={row.slug} size={28} />
              )}
              {row.slug === null ? row.name : <a href={asset(`/compare/${row.slug}/`)} className="flex min-h-11 items-center">{row.name}</a>}
            </span>
            {[
              ["Where it runs", row.runsOn],
              ["Licence", row.licence],
              ["Models", row.models],
            ].map(([label, value]) => (
              <span key={label} className="mt-2.5 grid grid-cols-[112px_1fr] gap-2.5 text-[16px] leading-[1.35] desk:mt-0 desk:block desk:text-[17px]">
                <span className="font-normal desk:sr-only">{label}</span>
                <span className="max-desk:font-semibold">{value}</span>
              </span>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Every comparison, grouped, each with its logo. `current` marks the page being read. */
export function RivalGroups({ current }: { current?: string }) {
  return (
    <div className="bento">
      {RIVAL_GROUPS.map((group) => (
        <div key={group.title} className={`card ${group.span} px-[18px] py-5 desk:px-[30px] desk:py-7`} style={{ background: group.color }}>
          <h3 className="heading">{group.title}</h3>
          <ul className="mt-[18px] flex flex-wrap gap-[9px]">
            {group.slugs.map((slug) => (
              <li key={slug}>
                <a
                  href={asset(`/compare/${slug}/`)}
                  aria-current={slug === current ? "page" : undefined}
                  className={`flex min-h-[52px] items-center gap-2.5 rounded-[17px] py-2 pl-3 pr-[18px] text-[17px] font-semibold tracking-[-0.015em] transition-transform duration-300 ease-spring hover:-translate-y-0.5 aria-[current=page]:opacity-45 desk:text-[18px] ${group.color ? "bg-white" : "bg-key"}`}
                >
                  <Marks slug={slug} size={26} />
                  {nameOf(slug)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Our agent and the other product, side by side above the title. */
export function FaceOff({ slug }: { slug: string }) {
  const tile = "grid size-[84px] place-items-center rounded-[30%] desk:size-[116px]";
  return (
    <div aria-hidden className="mt-9 flex items-center justify-center gap-4 desk:-mb-7 desk:mt-6 desk:gap-6">
      <span className={`${tile} bg-mint`}>
        <span className="bob w-[62%]">
          <Character agent={0} />
        </span>
      </span>
      <span className="text-[20px] text-muted">or</span>
      <span className={`${tile} bg-white shadow-[0_0_0_1px_rgb(12_14_20/0.08),0_24px_40px_-26px_rgb(12_14_20/0.5)]`}>
        <span className="flex gap-1.5">
          {rivalMarks(slug).map((mark, index, all) => (
            <BrandMark key={index} source={mark} size={all.length > 1 ? 32 : 50} />
          ))}
        </span>
      </span>
    </div>
  );
}

export function GlanceTable({ item }: { item: Comparison }) {
  return (
    <div className="card p-3 desk:p-4">
      <table className="block w-full text-left desk:table desk:border-separate desk:border-spacing-0">
        <thead className="hidden text-[22px] tracking-[-0.02em] desk:table-header-group">
          <tr>
            <th scope="col" className="w-[21%]">
              <span className="sr-only">Topic</span>
            </th>
            <th scope="col" className="w-[39.5%] rounded-t-[22px] bg-mint px-[26px] py-5 font-semibold">
              <Logo />
            </th>
            <th scope="col" className="px-[26px] py-5 font-semibold">
              <span className="flex items-center gap-3">
                <Marks slug={item.slug} size={28} />
                {item.name}
              </span>
            </th>
          </tr>
        </thead>
        <tbody className="block text-[16px] leading-[1.45] desk:table-row-group desk:text-[16.5px]">
          {item.facts.glance.map((row) => (
            <tr key={row.area} className="block border-b border-ink/[0.08] px-1.5 py-[18px] last:border-0 desk:table-row">
              <th scope="row" className="block pb-3 text-[19px] font-semibold tracking-[-0.02em] desk:table-cell desk:px-5 desk:py-5 desk:align-top desk:text-[16.5px] desk:tracking-normal">
                {row.area}
              </th>
              <td className="mb-2 block rounded-2xl bg-[#e0f9ef] px-3.5 py-[13px] desk:table-cell desk:rounded-none desk:px-[26px] desk:py-5 desk:align-top">
                <b aria-hidden className="mb-1 block font-semibold desk:hidden">
                  AgenticOS
                </b>
                {row.us}
              </td>
              <td className="block rounded-2xl bg-tile px-3.5 py-[13px] desk:table-cell desk:rounded-none desk:bg-transparent desk:px-[26px] desk:py-5 desk:align-top">
                <b aria-hidden className="mb-1 flex items-center gap-2 font-semibold desk:hidden">
                  <Marks slug={item.slug} size={18} />
                  {item.name}
                </b>
                {row.them.map((line) => (
                  <span key={line} className="block [&+&]:mt-2">
                    {line}
                  </span>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The answer first: what AgenticOS adds, and when the other product is the better choice. */
export function Verdict({ item }: { item: Comparison }) {
  return (
    <div className="rise-group grid gap-3 desk:grid-cols-2 desk:gap-[18px]">
      <div className="card bg-mint px-5 pb-5 pt-6 desk:px-9 desk:pb-9 desk:pt-8" style={{ background: "#5fe0b4" }}>
        <h2 className="heading">What AgenticOS adds</h2>
        <ul className="mt-5 grid gap-2">
          {item.facts.further.map((point, index) => (
            <li key={point.title}>
              <a href={`#difference-${index + 1}`} className="group flex min-h-[54px] items-center gap-3 rounded-[17px] bg-white/60 px-4 py-3 text-[17px] font-semibold leading-tight transition-colors hover:bg-white">
                <span className="flex-1">{point.title}</span>
                <ArrowDown aria-hidden className="size-[18px] flex-none transition-transform duration-300 ease-spring group-hover:translate-y-1" strokeWidth={2.4} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="card px-5 pb-5 pt-6 desk:px-9 desk:pb-9 desk:pt-8">
        <h2 className="heading flex items-center gap-3">
          <Marks slug={item.slug} size={26} />
          Choose {item.name} if
        </h2>
        <ul className="mt-5 grid gap-4 text-[17px] leading-[1.45]">
          {item.facts.enough.map((reason) => (
            <li key={reason} className="flex gap-3">
              <Check aria-hidden className="mt-[3px] size-[19px] flex-none" strokeWidth={2.6} />
              {reason}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const FIELDS = ["#bbd1ff", "#ffc24b", "#ff9fc6", "#5fe0b4", "#ffa767", "#d9c8ff"] as const;

/** Paragraphs, with the "• " ones gathered into lists. */
function Paragraphs({ body }: { body: readonly string[] }) {
  return (
    <div className="mt-4 grid gap-3 text-[17px] leading-[1.55] text-body desk:text-[18px]">
      {body.map((text) =>
        text.startsWith("• ") ? (
          <p key={text} className="flex gap-3">
            <Check aria-hidden className="mt-[5px] size-[18px] flex-none text-ok" strokeWidth={2.6} />
            <span>{text.slice(2)}</span>
          </p>
        ) : (
          <p key={text}>{text}</p>
        ),
      )}
    </div>
  );
}

/** One row per difference: the explanation beside a picture of the thing itself. */
export function Differences({ item }: { item: Comparison }) {
  const scenes = scenesFor(item.facts.further);
  return (
    <div className="rise-group grid gap-14 desk:gap-24">
      {item.facts.further.map((point, index) => {
        const Scene = scenes[index];
        return (
          <article key={point.title} id={`difference-${index + 1}`} className="grid scroll-mt-24 items-center gap-6 desk:scroll-mt-32 desk:grid-cols-2 desk:gap-[72px]">
            <div className={`rounded-[28px] px-4 py-7 desk:flex desk:min-h-[430px] desk:flex-col desk:justify-center desk:rounded-[40px] desk:px-14 desk:py-12 ${index % 2 === 1 ? "desk:order-2" : ""}`} style={{ background: FIELDS[index % FIELDS.length] }}>
              {Scene ? <Scene /> : null}
            </div>
            <div className="px-1 desk:px-0">
              <h3 className="text-balance text-[29px] font-semibold leading-[1.08] tracking-[-0.04em] desk:text-[42px]">{point.title}</h3>
              <Paragraphs body={point.body} />
            </div>
          </article>
        );
      })}
    </div>
  );
}

/** Real captures of the console, so the reader sees the product and not only a claim about it. */
export function ProductScreens({ item }: { item: Comparison }) {
  return (
    <Section title="This is what it looks like." lead="Screens from AgenticOS, with sample data.">
      <div className="rise-group grid gap-8 desk:grid-cols-2 desk:gap-[18px]">
        {item.screens.map((screen) => (
          <figure key={screen.src}>
            <div className="card aspect-[16/11]">
              <img
                src={asset(screen.src)}
                width={screen.width}
                height={screen.height}
                alt={screen.alt}
                loading="lazy"
                className="block h-auto max-w-none"
                style={{ width: `${screen.crop.width}%`, marginLeft: `${screen.crop.left}%` }}
              />
            </div>
            <figcaption className="mt-3.5 px-2 text-[16.5px] text-body">{screen.caption}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

/** Three ways to pay: the other product, AgenticOS on your own server, or hosted by us. */
export function Costs({ item }: { item: Comparison }) {
  const price = item.facts.glance.find((row) => /pric|cost|fee|billing|commercial/i.test(row.area));
  const box = "flex flex-col rounded-[28px] p-6 desk:rounded-[36px] desk:p-8";
  return (
    <Section id="pricing" title="What it costs.">
      <div className={`rise-group grid gap-3 desk:gap-[18px] ${price ? "desk:grid-cols-3" : "desk:grid-cols-2"}`}>
        {price ? (
          <div className={`${box} bg-white shadow-[0_0_0_1px_rgb(12_14_20/0.07)]`}>
            <h3 className="heading flex items-center gap-3">
              <Marks slug={item.slug} size={26} />
              {item.name}
            </h3>
            <div className="mt-5 grid gap-3 text-[17px] leading-[1.5]">
              {price.them.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        ) : null}
        <div className={`${box} bg-mint`}>
          <h3 className="heading">AgenticOS on your server</h3>
          <p className="figure mt-5 text-[60px]">$0</p>
          <p className="mb-7 mt-3 text-[17px] leading-[1.5]">No licence and no seat fee, for any number of people. You pay for your server and for the models you use.</p>
          <div className="mt-auto grid">
            <SelfHostButton tone="white" />
          </div>
        </div>
        <div className={`${box} bg-ink text-white`}>
          <h3 className="heading">AgenticOS, run for you</h3>
          <p className="mt-5 flex items-end gap-2.5">
            <span className="figure text-[60px]">{cloud.price}</span>
            <span className="pb-1 text-[16px] leading-tight text-[#cfd3df]">per person a month</span>
          </p>
          <p className="mb-7 mt-3 text-[17px] leading-[1.5] text-[#cfd3df]">Your own private server, ready in one working day. AI models are not included. Full refund within 14 days.</p>
          <div className="mt-auto grid">
            <PayButton className="!px-3.5 !text-[18px]" />
          </div>
        </div>
      </div>
    </Section>
  );
}

/** How to check the comparison yourself, and how the two products work side by side. */
export function TryBoth({ item, agent = 3 }: { item: Comparison; agent?: AgentIndex }) {
  const { trial, together } = item.facts;
  if (trial.length + together.length === 0) return null;
  const blocks = [
    { title: "Test it yourself", body: trial, color: "#ffc24b" },
    { title: "Or use both", body: together, color: "#d9c8ff" },
  ].filter((block) => block.body.length > 0);
  return (
    <Section title="Not sure yet?">
      <div className={`rise-group grid gap-3 desk:gap-[18px] ${blocks.length > 1 ? "desk:grid-cols-2" : ""}`}>
        {blocks.map((block, index) => (
          <div key={block.title} className="flex flex-col overflow-hidden rounded-[28px] px-5 pt-6 desk:rounded-[40px] desk:px-10 desk:pt-9" style={{ background: block.color }}>
            <h3 className="heading">{block.title}</h3>
            <div className="mb-6 mt-3.5 grid max-w-[720px] gap-3 text-[17px] leading-[1.55] desk:text-[18px]">
              {block.body.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <span aria-hidden className="-mb-4 mt-auto block w-[92px] self-end overflow-hidden desk:-mb-7 desk:w-[150px]">
              <Character agent={((agent + index) % 5) as AgentIndex} />
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}
