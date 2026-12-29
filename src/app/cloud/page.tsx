import { JsonLd } from "@/components/json-ld";
import { Launch } from "@/components/pages/launch";
import { ModelSources } from "@/components/pages/plans";
import { CloudSteps, Receipt } from "@/components/pages/receipt";
import { Rollout } from "@/components/pages/rollout";
import { Closing } from "@/components/shared/closing";
import { Pricing } from "@/components/shared/pricing";
import { ProductShots } from "@/components/shared/product-shots";
import { Questions } from "@/components/shared/section";
import { SitePage } from "@/components/shared/site-page";
import { cloud } from "@/content";
import { faqData } from "@/lib/faq-data";
import { breadcrumb, pageMetadata } from "@/lib/page-meta";

const PATH = "cloud/";

export const metadata = pageMetadata(
  PATH,
  "AgenticOS Cloud: a private server for your team",
  `AgenticOS on a private server that Vstorm sets up and runs for you. ${cloud.price} per person a month, ready within one working day, 14-day refund.`,
);

export default function CloudPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [breadcrumb(PATH, "Cloud"), faqData(PATH, cloud.questions)] }} />
      <SitePage current="/cloud/">
        <Pricing as="h1" />
        <Launch />
        <CloudSteps />
        <Receipt />
        <ModelSources />
        <ProductShots />
        <Rollout />
        <Questions items={cloud.questions} title="Before you pay." agent={1} />
        <Closing />
      </SitePage>
    </>
  );
}
