import { Character } from "@/components/shared/character";
import { LinkButton } from "@/components/shared/links";
import { BrandMark } from "@/components/shared/mark";
import { Section } from "@/components/shared/section";
import { comparisons } from "@/compare";
import { asset } from "@/lib/site";
import { FEATURED_RIVALS, rivalMarks } from "@/rivals";

/** One of our agents face to face with the other product. Each tile opens its own comparison. */
export function RivalTiles() {
  return (
    <Section title="AgenticOS, or something else?" lead="Six honest comparisons, with the cases where the other one is the better choice.">
      <div className="grid grid-cols-2 gap-2.5 desk:grid-cols-3 desk:gap-[18px]">
        {FEATURED_RIVALS.map((rival) => (
          <a key={rival.slug} href={asset(`/compare/${rival.slug}/`)} className="group block overflow-hidden rounded-3xl bg-white shadow-[0_0_0_1px_rgb(12_14_20/0.07)] desk:rounded-[34px]">
            <span aria-hidden className="relative block h-[118px] overflow-hidden tab:h-[180px] desk:h-[230px]" style={{ background: rival.color }}>
              <span className="absolute inset-0 bg-[radial-gradient(rgb(16_18_22/0.28)_26%,transparent_30%)] bg-[length:9px_9px] [mask-image:linear-gradient(100deg,transparent_40%,#000)]" />
              <span className="absolute -bottom-2 left-3 w-[66px] transition-transform duration-500 ease-spring group-hover:-translate-y-3 group-hover:-rotate-6 tab:w-[110px] desk:-bottom-3.5 desk:left-[34px] desk:w-[138px]">
                <Character agent={rival.agent} />
              </span>
              <span className="absolute bottom-[18px] right-3 grid size-[54px] place-items-center rounded-[32%] bg-white shadow-[0_18px_30px_-16px_rgb(12_14_20/0.6)] transition-transform duration-500 ease-spring group-hover:-translate-y-2 group-hover:rotate-6 tab:size-20 desk:bottom-10 desk:right-[38px] desk:size-[100px]">
                {rivalMarks(rival.slug).map((mark, index) => (
                  <BrandMark key={index} source={mark} size="54%" />
                ))}
              </span>
            </span>
            <span className="block px-3.5 pb-4 pt-[13px] desk:px-[26px] desk:pb-[26px] desk:pt-[22px]">
              <b className="block text-[16px] leading-[1.2] tracking-[-0.025em] desk:text-[23px]">or {rival.name}?</b>
              <span className="mt-[5px] block text-[14px] leading-[1.35] text-body desk:text-[16.5px]">{rival.runsOn}</span>
            </span>
          </a>
        ))}
      </div>
      <div className="mt-7 flex justify-center">
        <LinkButton href="/compare/" tone="line">
          All {comparisons.length} comparisons
        </LinkButton>
      </div>
    </Section>
  );
}
