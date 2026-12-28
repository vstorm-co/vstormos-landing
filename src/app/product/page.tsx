import { ArrowRight } from "lucide-react";

import { Capabilities } from "@/components/capabilities";
import { Cta } from "@/components/cta";
import { Draws } from "@/components/draws";
import { Everywhere } from "@/components/everywhere";
import { Expertise } from "@/components/expertise";
import { Footer } from "@/components/footer";
import { HowItWorks } from "@/components/how-it-works";
import { JsonLd } from "@/components/json-ld";
import { Nav } from "@/components/nav";
import { PageHero } from "@/components/page-hero";
import { PlatformChoice } from "@/components/platform-choice";
import { Showcase } from "@/components/showcase";
import { Together } from "@/components/together";
import { VisibleMotion } from "@/components/visible-motion";
import { Spotlights } from "@/components/spotlights";
import { ButtonLink } from "@/components/ui";
import { WorkflowMotion } from "@/components/workflow-motion";
import { links } from "@/content";
import { breadcrumb, pageMetadata } from "@/lib/page-meta";
import { asset } from "@/lib/site";

const PATH = "product/";

export const metadata = pageMetadata(
  PATH,
  "Product tour: AI teammates, apps and workflows",
  "A tour of AgenticOS: AI teammates that delegate, browse, run code, draw, build apps and follow your team's skills, in the browser, desktop and phone apps.",
);

export default function ProductPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [breadcrumb(PATH, "Product")] }} />
      <VisibleMotion />
      <Spotlights />
      <Nav home={asset("/")} solid />
      <main id="content" className="inside">
        <PageHero
          scene="subagents"
          crumb="Product"
          title={
            <>
              One workspace{" "}
              <span className="text-accent">for your AI agents.</span>
            </>
          }
          lead="Ask Sales for a quote. Bring in Finance to check the margin. Share the result as an app your colleagues can open on a phone or desktop."
          actions={
            <>
              <ButtonLink href={asset("/#quickstart")} className="h-12 px-6">
                Get started free <ArrowRight className="size-4" />
              </ButtonLink>
              <ButtonLink href="#product" tone="ghost-dark" className="h-12 px-6">
                Explore the product <span aria-hidden>↓</span>
              </ButtonLink>
              <a className="more-link" href={links.tour}>Full tour ↗</a>
            </>
          }
        />
        <Showcase />
        <Together />
        <HowItWorks />
        <Expertise />
        <Draws />
        <WorkflowMotion />
        <Capabilities />
        <Everywhere />
        <PlatformChoice />
        <Cta />
      </main>
      <Footer home={asset("/")} />
    </>
  );
}
