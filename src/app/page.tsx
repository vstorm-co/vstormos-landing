import { Capabilities } from "@/components/capabilities";
import { Control } from "@/components/control";
import { Cta } from "@/components/cta";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { Footer } from "@/components/footer";
import { Hero, RecognitionStrip } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Integrations } from "@/components/integrations";
import { Nav } from "@/components/nav";
import { Ownership } from "@/components/ownership";
import { Quickstart } from "@/components/quickstart";
import { VisibleMotion } from "@/components/visible-motion";
import { Spotlights } from "@/components/spotlights";
import { FloatingCta } from "@/components/floating-cta";
import { Statement } from "@/components/statement";
import { Subscriptions } from "@/components/subscriptions";
import { Explorer } from "@/components/explorer";
import { Together } from "@/components/together";
import { Coding } from "@/components/coding";
import { UseCases } from "@/components/use-cases";
import { Pricing } from "@/components/pricing";
import { News } from "@/components/news";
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
    <>
      <JsonLd data={faqData} />
      <VisibleMotion />
      <Spotlights />
      <FloatingCta />
      <Nav />
      <main id="content">
        <Hero />
        <RecognitionStrip />
        <Statement />
        <Explorer />
        <Together />
        <HowItWorks />
        <Control />
        <Ownership />
        <Subscriptions />
        <Coding />
        <Capabilities />
        <Integrations />
        <News />
        <UseCases />
        <Pricing />
        <Quickstart />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
