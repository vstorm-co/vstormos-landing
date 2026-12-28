import type { Metadata } from "next";

import { CHECKED } from "@/compare";
import { QuickTable, RivalGroups } from "@/components/pages/comparison";
import { linkProps } from "@/components/shared/links";
import { PayBand } from "@/components/shared/pay-band";
import { PageTop, Section } from "@/components/shared/section";
import { SitePage } from "@/components/shared/site-page";
import { DOCS, links } from "@/content";

const description =
  "Compare AI agent platforms: team workspaces, open-source platforms, self-hosted chat, European vendors and automation. Review deployment, licences and controls.";

export const metadata: Metadata = {
  title: "Compare AgenticOS with ChatGPT, Claude, Copilot Studio and more",
  description,
  alternates: { canonical: "compare/" },
  openGraph: {
    type: "website",
    url: "compare/",
    siteName: "AgenticOS",
    title: "Compare AgenticOS",
    description,
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "Compare AgenticOS",
      },
    ],
  },
};

export default function CompareIndex() {
  return (
    <SitePage current="/compare/">
      <PageTop title="Which one fits your team?" lead="See where each product runs, which models it takes and when the other one is the better choice.">
        <QuickTable />
      </PageTop>
      <Section title="Pick one to compare.">
        <RivalGroups />
        <p className="mx-auto mt-6 max-w-[640px] text-balance text-center text-[15px] leading-normal text-muted">
          Vendor pages checked {CHECKED}. Every source is linked in{" "}
          <a {...linkProps(links.comparison)} className="text-link">
            the docs
          </a>
          , next to the{" "}
          <a {...linkProps(`${DOCS}/about/licence-terms/`)} className="text-link">
            licence terms
          </a>
          .
        </p>
      </Section>
      <PayBand title="Try it with your team." />
      <div className="section-end" />
    </SitePage>
  );
}
