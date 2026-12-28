import type { QuestionItem } from "@/components/shared/section";
import { PAGE_URL } from "@/lib/site";

/** FAQ structured data. Pass only questions the page shows. */
export function faqData(path: string, items: readonly QuestionItem[]): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    "@id": `${PAGE_URL}/${path}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
