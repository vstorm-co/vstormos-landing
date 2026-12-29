import { Scene } from "@/components/scenes/scene";
import { PayButton, SelfHostButton } from "@/components/shared/links";
import { Actions } from "@/components/shared/section";
import { cloud } from "@/content";

/** The last screen of the home page, with a crowd of candidates under the buttons. */
export function FinalCrowd() {
  return (
    <section className="section">
      <div className="wrap flex flex-col items-center gap-5 text-center desk:gap-7">
        <h2 className="title title-xl">Who will you hire first?</h2>
        <p className="lead">Your own AgenticOS, for {cloud.price} a person each month.</p>
        <Actions>
          <PayButton />
          <SelfHostButton tone="white" />
        </Actions>
      </div>
      <Scene name="crowd" crop={[0, 170, 1280, 590]} phone={[290, 170, 700, 590]} className="[mask-image:linear-gradient(transparent,#000_16%)]" />
    </section>
  );
}
