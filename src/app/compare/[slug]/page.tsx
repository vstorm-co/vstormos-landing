import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { comparisons, findComparison } from "@/compare";
import { JsonLd } from "@/components/json-ld";
import { Costs, Differences, FaceOff, GlanceTable, ProductScreens, RivalGroups, TryBoth, Verdict } from "@/components/pages/comparison";
import { linkProps } from "@/components/shared/links";
import { PageTop, Questions, Section } from "@/components/shared/section";
import { SitePage } from "@/components/shared/site-page";
import { shareCard } from "@/lib/page-meta";
import { asset, CONTENT_UPDATED, PAGE_URL } from "@/lib/site";

// Only the comparisons in `@/compare` exist; anything else is the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return comparisons.map((item) => ({ slug: item.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = findComparison((await params).slug);
  if (item === undefined) notFound();
  const path = `compare/${item.slug}/`;
  const card = shareCard(`compare-${item.slug}`, `AgenticOS or ${item.name}?`);
  return {
    // The site's name is not said twice, and a long title keeps its own words.
    title: item.metaTitle.includes("AgenticOS") || item.metaTitle.length > 48 ? { absolute: item.metaTitle } : item.metaTitle,
    description: item.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: "AgenticOS",
      title: `AgenticOS vs ${item.name}`,
      description: item.description,
      images: [card],
    },
    twitter: {
      card: "summary_large_image",
      title: `AgenticOS vs ${item.name}`,
      description: item.description,
      images: [card],
    },
  };
}

export default async function ComparisonPage({ params }: Props) {
  const item = findComparison((await params).slug);
  if (item === undefined) notFound();
  const url = `${PAGE_URL}/compare/${item.slug}/`;
  const checked = item.facts.checked;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "AgenticOS",
            item: `${PAGE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Compare",
            item: `${PAGE_URL}/compare/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `AgenticOS vs ${item.name}`,
            item: url,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: `AgenticOS vs ${item.name}`,
        description: item.description,
        dateModified: CONTENT_UPDATED,
        about: [{ "@id": `${PAGE_URL}/#software` }, { "@type": "Thing", name: item.name }],
        publisher: { "@id": "https://vstorm.co/#organization" },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: item.facts.faq.map((entry) => ({
          "@type": "Question",
          name: entry.q,
          acceptedAnswer: { "@type": "Answer", text: entry.a },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={data} />
      <SitePage current="/compare/">
        <nav aria-label="Breadcrumb" className="wrap pt-5 desk:pt-10">
          <a href={asset("/compare/")} className="key">
            <ArrowLeft aria-hidden className="size-[18px]" strokeWidth={2.2} />
            All comparisons
          </a>
        </nav>
        <FaceOff slug={item.slug} />
        <PageTop title={<>AgenticOS or {item.name}?</>} lead={item.lead}>
          <Verdict item={item} />
        </PageTop>
        <Section title="Side by side.">
          <GlanceTable item={item} />
          <p className="mt-5 text-center text-[15px] leading-normal text-muted">
            {checked ? `Vendor pages checked ${checked}. ` : ""}
            <a {...linkProps(item.guide)} className="text-link">
              Read the guide in our docs
            </a>
          </p>
        </Section>
        <Section title="Where AgenticOS goes further.">
          <Differences item={item} />
        </Section>
        <ProductScreens item={item} />
        <Costs item={item} />
        <TryBoth item={item} />
        <Questions items={item.facts.faq} />
        <Section title="Other comparisons.">
          <RivalGroups current={item.slug} />
        </Section>
        <div className="section-end" />
      </SitePage>
    </>
  );
}
