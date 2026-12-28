import { ArrowRight, Check } from "lucide-react";

import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { Nav } from "@/components/nav";
import { PageHero } from "@/components/page-hero";
import { Spotlights } from "@/components/spotlights";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { cloud, vstorm } from "@/content";
import { breadcrumb, pageMetadata } from "@/lib/page-meta";
import { asset } from "@/lib/site";

const PATH = "cloud/";

export const metadata = pageMetadata(
  PATH,
  "AgenticOS Cloud: a private server for your team",
  `AgenticOS on a private server that Vstorm sets up and runs for you. ${cloud.price} per person a month, ready within one working day, 14-day refund.`,
);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumb(PATH, "Cloud"),
    {
      "@type": "FAQPage",
      mainEntity: cloud.questions.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function CloudPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <Spotlights />
      <Nav home={asset("/")} solid />
      <main id="content" className="inside">
        <PageHero
          scene="server"
          crumb="AgenticOS Cloud"
          title={
            <>
              Your own AgenticOS. <span className="text-accent">We run the server.</span>
            </>
          }
          lead={`${cloud.price} per person a month. Your company gets a private server, and a person from Vstorm helps you build your first agent.`}
          actions={
            <ButtonLink href={cloud.checkout} className="h-12 px-6">
              {cloud.cta} <ArrowRight className="size-4" />
            </ButtonLink>
          }
          note={cloud.setup}
        />

        <section className="bg-paper px-5 pb-20 md:px-8 md:pb-28">
          <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-14">
            <video
              controls
              playsInline
              preload="none"
              poster={asset("/crew/social.jpg")}
              src={asset("/launch/after-hours.mp4")}
              aria-label="AgenticOS product film, 1 minute 41 seconds"
              className="aspect-video w-full rounded-[24px] bg-violet object-cover ring-1 ring-line"
            >
              <track kind="captions" src={asset("/launch/after-hours.en.vtt")} srcLang="en" label="English" />
              <track kind="subtitles" src={asset("/launch/after-hours.pl.vtt")} srcLang="pl" label="Polski" />
            </video>
            <div>
              <h2 className="display-tight text-[clamp(1.8rem,3vw,2.6rem)] font-medium text-ink">What you get</h2>
              <ul className="mt-6 space-y-3.5">
                {cloud.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[16.5px] leading-snug text-ink-soft">
                    <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-ok" strokeWidth={2.6} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="questions" className="px-5 md:px-8">
          <div className="mx-auto max-w-[860px]">
            <SectionHeading eyebrow="Before you pay" title="How it works" />
            <dl className="mt-10 divide-y divide-line rounded-[22px] bg-card px-6 ring-1 ring-line md:px-8">
              {cloud.questions.map((item) => (
                <div key={item.q} className="py-6">
                  <dt className="text-[17px] font-semibold text-ink">{item.q}</dt>
                  <dd className="mt-2 text-pretty text-[16px] leading-relaxed text-muted">{item.a}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href={cloud.checkout} className="h-12 px-6">
                {cloud.cta} <ArrowRight className="size-4" />
              </ButtonLink>
              <ButtonLink href={vstorm.contact} tone="ghost-dark" className="h-12 px-6">
                More than {cloud.maxSeats} people? Talk to us
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <Footer home={asset("/")} />
    </>
  );
}
