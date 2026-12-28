import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CHECKED, comparisons, findComparison } from "@/compare";
import { JsonLd } from "@/components/json-ld";
import { ChooseThem, FaceOff, GlanceTable, RivalGroups } from "@/components/pages/comparison";
import { linkProps } from "@/components/shared/links";
import { PayBand } from "@/components/shared/pay-band";
import { PageTop, Questions, Section } from "@/components/shared/section";
import { SitePage } from "@/components/shared/site-page";
import { asset, PAGE_URL } from "@/lib/site";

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
  return {
    title: item.metaTitle,
    description: item.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: "AgenticOS",
      title: `AgenticOS vs ${item.name}`,
      description: item.description,
      images: [
        {
          url: "/images/og.jpg",
          width: 1200,
          height: 630,
          alt: `AgenticOS vs ${item.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `AgenticOS vs ${item.name}`,
      description: item.description,
    },
  };
}

export default async function ComparisonPage({ params }: Props) {
  const item = findComparison((await params).slug);
  if (item === undefined) notFound();
  const url = `${PAGE_URL}/compare/${item.slug}/`;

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
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: item.faq.map((entry) => ({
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
          <GlanceTable item={item} />
          <p className="mt-5 text-center text-[15px] leading-normal text-muted">
            Vendor pages checked {item.checkedDate ?? CHECKED}.{" "}
            <a {...linkProps(item.guide)} className="text-link">
              Read the full guide with sources
            </a>
          </p>
        </PageTop>
        <Section title="Where AgenticOS differs.">
          <div className="bento">
            {item.further.map((point, index) => (
              <div key={point.title} className={`card px-5 py-[22px] desk:px-[34px] desk:py-8 ${item.further.length % 2 === 1 && index === item.further.length - 1 ? "span-12" : "span-6"}`}>
                <h3 className="heading">{point.title}</h3>
                <p className="mt-[9px] text-[16.5px] leading-normal text-body">{point.body}</p>
              </div>
            ))}
          </div>
        </Section>
        <ChooseThem item={item} />
        <Questions items={item.faq} />
        <PayBand title="Try it with your team." />
        <Section title="Other comparisons.">
          <RivalGroups current={item.slug} />
        </Section>
        <div className="section-end" />
      </SitePage>
    </>
  );
}
