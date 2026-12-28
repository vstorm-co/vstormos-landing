import { PayButton, SelfHostButton } from "@/components/shared/links";
import { Actions } from "@/components/shared/section";
import { cloud } from "@/content";

export function Closing() {
  return (
    <section className="section pb-[76px] desk:pb-[130px]">
      <div className="wrap flex flex-col items-center gap-5 text-center desk:gap-7">
        <h2 className="title title-xl">Who will you hire first?</h2>
        <p className="lead">Your own AgenticOS, for {cloud.price} a person each month.</p>
        <Actions>
          <PayButton />
          <SelfHostButton tone="white" />
        </Actions>
      </div>
    </section>
  );
}
