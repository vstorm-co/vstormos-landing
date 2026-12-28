import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { GuideTiles, SmallerIdeas } from "@/components/pages/use-cases";
import { PayBand } from "@/components/shared/pay-band";
import { PageTop } from "@/components/shared/section";
import { SitePage } from "@/components/shared/site-page";
import { PAGE_URL } from "@/lib/site";
import { useCaseGuides } from "@/use-case-guides";

const description =
  "Explore AgenticOS use cases: company knowledge and LLM wikis, website shopping assistants, shared team Projects and AI workflows with Virtual Tables.";
export const metadata: Metadata = {
  title: "AI agent use cases for teams, knowledge and automation",
  description,
  alternates: { canonical: "use-cases/" },
  openGraph: {
    title: "Put AgenticOS to work",
    description,
    url: "use-cases/",
    images: [
      {
        url: "/screens/highlight-workflows.webp",
        width: 2400,
        height: 1500,
        alt: "AgenticOS workflow example",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Put AgenticOS to work",
    description,
    images: ["/screens/highlight-workflows.webp"],
  },
};

export default function UseCaseIndex() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "AgenticOS use cases",
          itemListElement: useCaseGuides.map((guide, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: guide.title + " " + guide.emphasis,
            url: `${PAGE_URL}/use-cases/${guide.slug}/`,
          })),
        }}
      />
      <SitePage current="/use-cases/">
        <PageTop title="What would you like off your desk?" lead="Look closely at four examples, or pick a guide and follow it step by step.">
          <GuideTiles />
        </PageTop>
        <SmallerIdeas />
        <PayBand />
        <div className="section-end" />
      </SitePage>
    </>
  );
}
