import { PayButton } from "@/components/shared/links";
import { cloud } from "@/content";

/** On a phone the price stays at the bottom of the screen until the footer. */
export function PayBar() {
  return (
    <div className="sticky bottom-0 z-30 flex items-center justify-between bg-white px-4 py-2.5 shadow-[0_-1px_0_rgb(12_14_20/0.1)] desk:hidden">
      <span className="whitespace-nowrap text-[14px] leading-tight">
        <b className="block text-[21px] leading-none tracking-[-0.03em]">{cloud.price}</b>
        per person / month
      </span>
      <PayButton compact className="max-[350px]:!px-3.5 max-[350px]:[&_.stripe-dot]:!hidden" />
    </div>
  );
}
