import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { guideLook } from "@/components/pages/use-cases";
import { LinkButton, linkProps, PriceButton } from "@/components/shared/links";
import { PayBand } from "@/components/shared/pay-band";
import { PageTop, Questions, Section } from "@/components/shared/section";
import { SitePage } from "@/components/shared/site-page";
import { asset, CONTENT_UPDATED, PAGE_URL } from "@/lib/site";
import { findUseCase, useCaseGuides } from "@/use-case-guides";

export const dynamicParams = false;
export function generateStaticParams() {
  return useCaseGuides.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = findUseCase((await params).slug);
  if (!item) notFound();
  const title = item.metaTitle;
  const path = `use-cases/${item.slug}/`;
  return {
    title,
    description: item.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title,
      description: item.description,
      url: path,
      images: [{ url: item.image, width: 2400, height: 1500, alt: item.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: item.description,
      images: [item.image],
    },
  };
}
export default async function UseCasePage({ params }: Props) {
  const item = findUseCase((await params).slug);
  if (!item) notFound();
  const url = `${PAGE_URL}/use-cases/${item.slug}/`;
  const look = guideLook(item.slug);
  const facts = [
    { title: "What you start with", body: item.input },
    { title: "What you get", body: item.result, color: look.color },
    { title: "How you check it", body: item.check },
  ];
  return (
    <>
      <JsonLd
        data={{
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
                  name: "Use cases",
                  item: `${PAGE_URL}/product/`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: item.title + " " + item.emphasis,
                  item: url,
                },
              ],
            },
            {
              "@type": "WebPage",
              "@id": url,
              url,
              name: item.title + " " + item.emphasis,
              description: item.description,
              dateModified: CONTENT_UPDATED,
              publisher: { "@id": "https://vstorm.co/#organization" },
            },
          ],
        }}
      />
      <SitePage current="/product/">
        <nav aria-label="Breadcrumb" className="wrap pt-5 desk:pt-10">
          <a href={asset("/product/#use-cases")} className="key">
            <ArrowLeft aria-hidden className="size-[18px]" strokeWidth={2.2} />
            All use cases
          </a>
        </nav>
        <PageTop
          title={look.title}
          lead={look.body}
          actions={
            <>
              <PriceButton />
              <LinkButton href={item.guide} tone="line">
                Open the guide
              </LinkButton>
            </>
          }
        >
          <figure>
            <a
              href={asset(item.image)}
              aria-label="Open the full-size product screenshot"
              className="block overflow-hidden rounded-[26px] px-2.5 pt-2.5 desk:rounded-[40px] desk:px-[60px] desk:pt-11"
              style={{ background: look.color }}
            >
              <img src={asset(item.image)} alt={item.alt} width={2400} height={1500} fetchPriority="high" className="block h-[240px] w-full rounded-t-[17px] object-cover object-left-top desk:h-[600px] desk:rounded-t-[20px]" />
            </a>
            <figcaption className="mx-auto mt-4 max-w-[640px] text-balance text-center text-[15px] text-muted">{item.caption}</figcaption>
          </figure>
          <div className="bento mt-6 desk:mt-9">
            {facts.map((fact) => (
              <div key={fact.title} className="card span-4 px-5 py-[22px] desk:p-[30px]" style={{ background: fact.color }}>
                <h2 className="heading">{fact.title}</h2>
                <p className="mt-[9px] text-[16.5px] leading-normal">{fact.body}</p>
              </div>
            ))}
          </div>
        </PageTop>
        <Section title="How to build it.">
          <ol className="bento">
            {item.steps.map((step) => (
              <li key={step.title} className="card span-6 px-5 py-[22px] desk:px-[34px] desk:py-8">
                <h3 className="heading">{step.title}</h3>
                <p className="mt-[9px] text-[16.5px] leading-normal text-body">{step.body}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-6 flex flex-wrap justify-center gap-[9px]">
            {item.related.map((link) => (
              <li key={link.href}>
                <a {...linkProps(link.href)} className="key">
                  {link.label}
                  <ArrowRight aria-hidden className="size-[18px]" strokeWidth={2.2} />
                </a>
              </li>
            ))}
          </ul>
        </Section>
        <Questions items={item.questions} title="Good to know." />
        <PayBand />
        <div className="section-end" />
      </SitePage>
    </>
  );
}
