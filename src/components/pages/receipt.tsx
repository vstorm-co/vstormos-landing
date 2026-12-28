import { Check, Mail } from "lucide-react";

import { BrandIcon } from "@/components/brand-icon";
import { Character } from "@/components/shared/character";
import { SceneCard, Section } from "@/components/shared/section";
import { cloud } from "@/content";

const LINES = [
  ["Private server", "Included"],
  ["Setup and updates", "Included"],
  ["Help with your first agent", "Included"],
  ["Every AgenticOS feature", "Included"],
  ["AI models", "You connect your own"],
] as const;

export function CloudSteps() {
  return (
    <Section title="From payment to first agent." lead="A person from Vstorm is with you the whole way.">
      <div className="bento">
        <SceneCard span="span-4" title="You pay by card" body="Pick your team size and pay through Stripe, monthly.">
          <div className="panel mx-auto w-full max-w-[360px] p-5">
            <div className="flex items-center justify-between">
              <span className="text-muted">10 people</span>
              <BrandIcon name="stripe" className="size-6" />
            </div>
            <b className="figure mb-4 mt-2.5 block text-[52px]">$290</b>
            <span className="key w-full !bg-stripe text-white">
              <Check aria-hidden className="size-[18px]" strokeWidth={2.6} />
              Paid
            </span>
          </div>
        </SceneCard>
        <SceneCard span="span-4" title="We set up your server" body="Within one working day you get the address by email." color="#bbd1ff">
          <div className="panel p-5">
            <b className="flex items-center gap-2.5">
              <Mail aria-hidden className="size-5" />
              Your AgenticOS is ready
            </b>
            <p className="mt-3 text-[16px]">Here is your address. Use the link to choose your password.</p>
            <b className="mt-3 block rounded-xl bg-tile px-3.5 py-[11px] text-[15px]">yourcompany.example</b>
          </div>
        </SceneCard>
        <SceneCard span="span-4" title="We build an agent together" body="Bring one task your team repeats. Then invite everyone." color="#ffa767">
          <div className="flex items-end justify-center gap-4">
            <span aria-hidden className="bob block w-[120px] desk:w-[150px]">
              <Character agent={3} />
            </span>
            <span className="mb-[70px] whitespace-nowrap rounded-[20px] rounded-bl-[5px] bg-ink px-[17px] py-[13px] text-[16px] font-semibold text-white desk:mb-[90px]">I’m ready!</span>
          </div>
        </SceneCard>
      </div>
    </Section>
  );
}

export function Receipt() {
  return (
    <Section>
      <div className="grid items-center gap-[34px] desk:grid-cols-2 desk:gap-[70px]">
        <div className="max-desk:text-center">
          <h2 className="title">One line on the bill.</h2>
          <p className="lead mt-[18px] max-desk:mx-auto desk:max-w-[430px]">AI models are the only extra. Use your company’s API keys, your own hardware or the plans your people already have.</p>
        </div>
        <div className="mx-auto w-full max-w-[460px] -rotate-1 desk:-rotate-2">
          <div className="receipt bg-white px-[30px] pb-11 pt-[34px]">
            <div className="flex items-center justify-between">
              <b className="text-[21px] tracking-[-0.02em]">AgenticOS Cloud</b>
              <BrandIcon name="stripe" className="size-7" />
            </div>
            <dl className="my-5 border-y-2 border-dashed border-[#cfd2da] py-3">
              {LINES.map(([item, price]) => (
                <div key={item} className="flex justify-between gap-4 py-2">
                  <dt>{item}</dt>
                  <dd className="text-right font-semibold">{price}</dd>
                </div>
              ))}
            </dl>
            <div className="flex items-center justify-between">
              One person, one month
              <b className="figure text-[52px]">{cloud.price}</b>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
