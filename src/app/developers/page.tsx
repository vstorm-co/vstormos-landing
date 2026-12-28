import { JsonLd } from "@/components/json-ld";
import { CodeTabs } from "@/components/pages/code-tabs";
import { FILES } from "@/components/pages/developer-files";
import { Extend, Stack } from "@/components/pages/engineering";
import { Peeking } from "@/components/shared/character";
import { LinkButton } from "@/components/shared/links";
import { PayBand } from "@/components/shared/pay-band";
import { Proof } from "@/components/shared/proof";
import { PageTop } from "@/components/shared/section";
import { SitePage } from "@/components/shared/site-page";
import { links } from "@/content";
import { breadcrumb, pageMetadata } from "@/lib/page-meta";

const PATH = "developers/";

export const metadata = pageMetadata(
  PATH,
  "For developers: Pydantic AI, HTTP API and MCP server",
  "Extend AgenticOS in typed Python on Pydantic AI: capabilities, YAML agent specs, an HTTP API, a WebSocket and an MCP server. Apache-2.0 and self-hosted.",
);

export default function DevelopersPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [breadcrumb(PATH, "Developers")] }} />
      <SitePage current="/developers/">
        <PageTop
          title={
            <>
              Build on it.
              <br />
              Own every line.
            </>
          }
          lead="Write tools in Python with Pydantic AI, keep agents as YAML in your repo, and call them over HTTP, WebSocket or MCP."
          actions={
            <>
              <LinkButton href={links.repo}>View the repository</LinkButton>
              <LinkButton href={links.addCapability} tone="line">
                Add a capability
              </LinkButton>
            </>
          }
        >
          <Peeking agents={[2]} />
          <CodeTabs tabs={FILES} label="Example files" className="relative mx-auto max-w-[980px] desk:min-h-[720px]" />
        </PageTop>
        <Extend />
        <Stack />
        <Proof />
        <PayBand title="Skip the server work." />
        <div className="section-end" />
      </SitePage>
    </>
  );
}
