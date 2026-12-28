import type { Comparison } from "@/compare";
import { comparisons } from "@/compare";
import { Logo } from "@/components/logo";
import { Character } from "@/components/shared/character";
import { BrandMark } from "@/components/shared/mark";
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
              {row.slug === null ? row.name : <a href={asset(`/compare/${row.slug}/`)}>{row.name}</a>}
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
          {item.glance.map((row) => (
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
                {row.them}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** When the other product is the better fit, and how the two work together. */
export function ChooseThem({ item }: { item: Comparison }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="grid items-center gap-6 rounded-[30px] bg-sun px-3.5 pb-3.5 pt-7 desk:grid-cols-[1fr_1.1fr] desk:gap-[60px] desk:rounded-[44px] desk:px-14 desk:py-[54px]">
          <div className="px-2 desk:px-0">
            <h2 className="title">Choose {item.name} if this is you.</h2>
            <span aria-hidden className="bob mt-[18px] block w-[100px] desk:mt-[34px] desk:w-[170px]">
              <Character agent={3} />
            </span>
          </div>
          <ul className="grid gap-2.5">
            {item.enough.map((reason) => (
              <li key={reason} className="rounded-[20px] bg-white px-[22px] py-[19px] text-[17px] font-medium leading-[1.45]">
                {reason}
              </li>
            ))}
          </ul>
        </div>
        <div className="card mt-3 px-5 py-[22px] desk:mt-[18px] desk:px-14 desk:py-9">
          <h3 className="heading">Or use both</h3>
          <p className="mt-2 max-w-[860px] text-[16.5px] leading-normal text-body">{item.together}</p>
        </div>
      </div>
    </section>
  );
}
