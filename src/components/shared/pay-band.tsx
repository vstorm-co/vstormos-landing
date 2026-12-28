import { Peeking } from "@/components/shared/character";
import { PayButton } from "@/components/shared/links";

/** The offer on pages that are about something else. */
export function PayBand({
  title = "Start with your team today.",
  body = "A private AgenticOS for $29 a person each month. Ready in one working day, or the first month is free.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section id="pricing" className="section">
      <div className="wrap">
        <Peeking agents={[1, 3, 4]} className="desk:!justify-end desk:pr-10" />
        <div className="relative grid items-center gap-[26px] rounded-[34px] bg-ink px-5 pb-5 pt-[34px] text-white desk:grid-cols-[minmax(0,1fr)_auto] desk:gap-[60px] desk:rounded-[44px] desk:px-14 desk:py-[54px]">
          <div>
            <h2 className="title">{title}</h2>
            <p className="mt-4 max-w-[540px] text-[18px] leading-normal text-[#cfd3df]">{body}</p>
          </div>
          <div className="grid gap-3">
            <PayButton />
            <span className="text-center text-[15px] text-[#cfd3df]">Full refund within 14 days</span>
          </div>
        </div>
      </div>
    </section>
  );
}
