import { BrandMark, type MarkSource } from "@/components/shared/mark";

const PLANS: readonly { name: string; mark: MarkSource }[] = [
  { name: "Claude", mark: { logo: "claude" } },
  { name: "ChatGPT", mark: { logo: "openai" } },
  { name: "Gemini", mark: { logo: "gemini" } },
  { name: "Grok", mark: { logo: "grok" } },
  { name: "Kimi", mark: { logo: "kimi" } },
  { name: "Devin", mark: { logo: "devin" } },
  { name: "Meta AI", mark: { logo: "meta" } },
  { name: "Copilot", mark: { logo: "copilot" } },
];

export function PlansStrip() {
  return (
    <section className="pt-16 desk:pt-[100px]">
      <p className="mb-6 text-center text-body">Runs on the AI plan you already have</p>
      <p className="sr-only">{PLANS.map((plan) => plan.name).join(", ")}</p>
      <div aria-hidden className="fade-edges">
        <div className="marquee">
          {[...PLANS, ...PLANS, ...PLANS, ...PLANS].map((plan, index) => (
            <span key={index} className="flex items-center gap-3 whitespace-nowrap px-4 text-[21px] font-semibold tracking-[-0.025em] desk:px-7 desk:text-[27px]">
              <BrandMark source={plan.mark} size="1.1em" />
              {plan.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
