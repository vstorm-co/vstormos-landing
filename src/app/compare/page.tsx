import type { Metadata } from "next";

import { comparisons } from "@/compare";
import { JsonLd } from "@/components/json-ld";
import { QuickTable, RivalGroups } from "@/components/pages/comparison";
import { linkProps } from "@/components/shared/links";
import { PayBand } from "@/components/shared/pay-band";
import { PageTop, Section } from "@/components/shared/section";
import { SitePage } from "@/components/shared/site-page";
import { DOCS, links } from "@/content";
import { breadcrumb, pageMetadata } from "@/lib/page-meta";
import { PAGE_URL } from "@/lib/site";

const description =
  "Compare AI agent platforms: team workspaces, open-source platforms, self-hosted chat, European vendors and automation. Review deployment, licences and controls.";

export const metadata: Metadata = {
  ...pageMetadata("compare/", "Compare AgenticOS with ChatGPT, Claude, Copilot Studio and more", description),
  title: { absolute: "AI agent platforms compared: AgenticOS and its alternatives" },
};

const data = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumb("compare/", "Compare"),
    {
      "@type": "ItemList",
      name: "AgenticOS compared with other products",
      itemListElement: comparisons.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `AgenticOS vs ${item.name}`,
        url: `${PAGE_URL}/compare/${item.slug}/`,
      })),
    },
  ],
};

export default function CompareIndex() {
  return (
    <SitePage current="/compare/">
      <JsonLd data={data} />
      <PageTop title="Which one fits your team?" lead="See where each product runs, which models it takes and when the other one is the better choice.">
        <QuickTable />
      </PageTop>
      <Section title="Pick one to compare.">
        <RivalGroups />
        <p className="mx-auto mt-6 max-w-[640px] text-balance text-center text-[15px] leading-normal text-muted">
          Each comparison says when we last checked the vendor’s pages. Sources are linked in{" "}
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
