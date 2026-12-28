import { ArrowRight } from "lucide-react";

import { Character } from "@/components/agent-stage";
import { ButtonLink, Eyebrow, Reveal } from "@/components/ui";
import { cloud, links } from "@/content";
import { asset } from "@/lib/site";

export function Cta() {
  return (
    <section className="bg-paper px-5 pb-24 md:px-8 md:pb-28">
      <Reveal className="mx-auto max-w-[1240px]">
        <div className="crew-closing">
            <div className="crew-orbit" aria-hidden="true">
              <div>
                <Character name="atlas" />
              </div>
              <div>
                <Character name="milo" />
              </div>
              <div>
                <Character name="nova" />
              </div>
              <div>
                <Character name="lumi" />
              </div>
              <div>
                <Character name="pip" />
              </div>
            </div>

          <div className="flex min-h-[440px] flex-col items-start justify-center p-8 md:min-h-[480px] md:p-16">
            <Eyebrow tone="dark">Your first routine</Eyebrow>
            <h2 className="display-tight mt-6 max-w-[16ch] text-[clamp(2.2rem,5vw,4rem)] font-medium text-white">
              Which task should be ready by morning?
            </h2>
            <p className="mt-5 max-w-[46ch] text-[16.5px] leading-relaxed text-white/80">
              Start with one task your team already repeats. Get a private server that we set up for you,
              or run AgenticOS on your own.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={asset("/#pricing")} tone="white" className="h-12 px-6">
                {cloud.cta} <ArrowRight className="size-4" />
              </ButtonLink>
              <ButtonLink href={asset("/#quickstart")} tone="ghost-light" className="h-12 px-6">
                Run it yourself, free
              </ButtonLink>
            </div>
            <a
              href={links.deck}
              target="_blank"
              rel="noreferrer"
              className="mt-6 text-[14px] font-medium text-white/75 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white"
            >
              Or click through the introduction
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
