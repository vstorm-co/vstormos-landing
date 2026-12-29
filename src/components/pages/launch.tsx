import { FluidScene } from "@/components/scenes/fluid-scene";
import { SceneHead } from "@/components/scenes/scene";

/** The delivery promise as a rocket that leaves on time. */
export function Launch() {
  return (
    <section className="section">
      <div className="mx-2.5 overflow-hidden rounded-[34px] bg-[#12163c] pt-10 text-white desk:mx-6 desk:rounded-[48px] desk:pt-[70px]">
        <SceneHead title="Ready in one working day." lead="Or the first month is free. Click to launch." dark />
        <FluidScene name="rocket" className="mt-5 h-[400px] [mask-image:linear-gradient(transparent,#000_9%)] desk:h-[clamp(440px,calc(100svh-390px),640px)]" />
      </div>
    </section>
  );
}
