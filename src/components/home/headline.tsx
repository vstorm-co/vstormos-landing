import { Scene } from "@/components/scenes/scene";

/**
 * The page's title. It is ordinary text, in the place and size the scene draws it,
 * until the scene starts and the agents land on the letters.
 */
export function Headline() {
  return (
    <div data-title="" className="headline relative w-full [container-type:inline-size] desk:w-[min(1090px,75.6vw)]">
      <h1 className="absolute inset-x-0 top-[68%] flex -translate-y-1/2 items-center justify-center whitespace-pre text-[11.38cqw] font-semibold leading-none tracking-[-0.055em]">
        Put an agent on{" "}
        <span className="inline-flex h-[1.02em] items-center gap-[0.13em] rounded-[0.33em] bg-[#bbd1ff] pl-[0.29em] pr-[0.2em]">
          <span aria-hidden className="h-[0.35em] w-[0.106em] rounded-full bg-[#0b0f18]" />
          <span aria-hidden className="h-[0.35em] w-[0.106em] rounded-full bg-[#0b0f18]" />
          <span className="pl-[0.11em]">it</span>
        </span>
      </h1>
      <Scene name="headline" crop={[60, 205, 1160, 285]} />
    </div>
  );
}
