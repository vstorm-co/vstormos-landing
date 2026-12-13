import { ArrowRight } from "lucide-react";

import { ButtonLink, Eyebrow, Reveal } from "@/components/ui";
import { links, vstorm } from "@/content";
import { asset, assetSet } from "@/lib/site";

export function Cta() {
  return (
    <section className="bg-paper px-5 pb-24 md:px-8 md:pb-28">
      <Reveal className="mx-auto max-w-[1240px]">
        <div className="grain relative isolate overflow-hidden rounded-[32px] bg-violet">
          <img
            src={asset("/images/night-3200.webp")}
            srcSet={assetSet("/images/night-1600.webp 1600w, /images/night-3200.webp 3200w")}
            sizes="(min-width: 1240px) 1240px, 100vw"
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-10 size-full object-cover object-[70%_50%]"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-violet-deep via-violet/60 to-transparent" />
          <img alt="" width="550" height="550" src={asset("/images/blobby-a.webp")} loading="lazy" className="closing-a absolute bottom-[13%] right-[8%] hidden w-[28%] rotate-[7deg] lg:block" />
          <div className="flex min-h-[440px] flex-col items-start justify-center p-8 md:min-h-[480px] md:p-16">
            <Eyebrow tone="dark">Your first routine</Eyebrow>
            <h2 className="display-tight mt-6 max-w-[16ch] text-[clamp(2.2rem,5vw,4rem)] font-medium text-white">
              Which task should be ready by morning?
            </h2>
            <p className="mt-5 max-w-[46ch] text-[16.5px] leading-relaxed text-white/80">
              Start with one task your team already repeats. Run AgenticOS on your servers or plan a rollout with Vstorm.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={asset("/#quickstart")} tone="white" className="h-12 px-6">
                Get started <ArrowRight className="size-4" />
              </ButtonLink>
              <ButtonLink href={vstorm.contact} tone="ghost-light" className="h-12 px-6">
                Talk to Vstorm about a rollout
              </ButtonLink>
            </div>
            <a href={links.deck} target="_blank" rel="noreferrer" className="mt-6 text-[14px] font-medium text-white/75 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white">
              Or click through the introduction
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
