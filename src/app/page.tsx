import { Control } from "@/components/control";
import { Cta } from "@/components/cta";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Integrations } from "@/components/integrations";
import { Nav } from "@/components/nav";
import { Ownership } from "@/components/ownership";
import { Quickstart } from "@/components/quickstart";
import { VisibleMotion } from "@/components/visible-motion";
import { Spotlights } from "@/components/spotlights";
import { SalesFlow } from "@/components/sales-flow";
import { Statement } from "@/components/statement";
import { Explorer } from "@/components/explorer";
import { UseCases } from "@/components/use-cases";
import { Pricing } from "@/components/pricing";
import { faq } from "@/content";
import { PAGE_URL } from "@/lib/site";

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${PAGE_URL}/#faq`,
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function Home() {
  return (
    <div className="company-home">
      <JsonLd data={faqData} />
      <VisibleMotion />
      <Spotlights />
      <Nav />
      <main id="content">
        <Hero />
        <Statement />
        <SalesFlow />
        <Explorer />
        <Pricing />
        <Integrations />
        <Control />
        <Ownership />
        <UseCases />
        <Quickstart />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
