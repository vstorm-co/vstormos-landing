import { PrivacyDocument } from "@/components/privacy-document";
import { pageMetadata } from "@/lib/page-meta";
import { asset } from "@/lib/site";

export const metadata = pageMetadata(
  "privacy/",
  "AgenticOS Privacy Policy",
  "How AgenticOS deployments and Vstorm handle workspace data, optional diagnostics, retention and privacy requests.",
);

export default function PrivacyPage() {
  return (
    <PrivacyDocument title="AgenticOS Privacy Policy" path="/privacy/">
      <p>
        AgenticOS is an open-source platform from Vstorm Sp. z o.o. This notice covers the AgenticOS workspace
        and Vstorm’s deployment diagnostics. See the <a href={asset("/privacy/ios/")}>iOS Privacy Policy</a> for
        the App Store app and the <a href="https://vstorm.co/privacy-policy/">Vstorm website privacy policy</a> for
        vstorm.co, including its forms and cookies.
      </p>

      <h2>Who handles your data</h2>
      <p>
        AgenticOS connects to a server chosen by you or your organization. The organization that runs your
        workspace determines why and how workspace data is processed, who can access it, which external
        services are connected, and how long it is kept. When Vstorm operates a workspace for an organization,
        Vstorm processes workspace data under the organization’s instructions and agreement. Vstorm receives
        deployment diagnostics separately when a workspace uses the default collector.
      </p>

      <h2>Workspace data and uses</h2>
      <ul>
        <li>Account and sign-in information, including name, email, account ID, role, session and security records, is used to manage access, provide support and protect the workspace.</li>
        <li>Prompts, conversations, files, images, imported messages and saved preferences are used to provide workspace features. If personal memory is enabled, agents may use saved preferences to tailor later responses.</li>
        <li>Knowledge-base searches and run records support troubleshooting and help workspace operators identify questions the knowledge base could not answer.</li>
        <li>Administrators and other members can access workspace content according to their roles and what has been shared with them.</li>
      </ul>

      <h2>Service providers and integrations</h2>
      <p>
        Depending on what is enabled, the workspace can send relevant content to its configured AI models,
        speech services, search services, document processors, storage or connected tools. This can include
        a prompt, an attachment, an excerpt from a document, an audio stream or a search query. Providers,
        processing locations and retention terms depend on the workspace and the agreements in place.
        Ask your workspace operator which providers apply to your use.
      </p>

      <h2>Deployment diagnostics</h2>
      <p>
        The default collector receives installation health, grouped error counts, coarse usage totals and
        pseudonymous activity signals. It estimates country or region from the network connection for usage
        statistics. These reports omit account names, email addresses, prompts and uploads. The collector
        retains raw activity events for seven days and daily pseudonymous activity and aggregates for 90 days.
        Workspace operators can disable this reporting or use their own collector. Vstorm uses these signals
        to understand usage and service health.
      </p>

      <h2>Retention and your rights</h2>
      <p>
        Workspace retention depends on the type of data and your operator’s settings. You can delete content
        you control in the workspace. Shared records, security logs and records an operator must keep may follow
        different retention rules. Contact your workspace operator to ask about access, correction, export,
        deletion or other privacy rights. For Vstorm’s own processing, send a request to{" "}
        <a href="mailto:gdpr@vstorm.co?subject=GDPR%20request">gdpr@vstorm.co</a>.
      </p>
      <p>
        See <a href={asset("/privacy/ios/#privacy-choices")}>Privacy choices and account deletion</a> for the
        steps available to users, and the{" "}
        <a href="https://vstorm-co.github.io/agenticos/data-protection/">AgenticOS data protection documentation</a>{" "}
        for technical details.
      </p>
    </PrivacyDocument>
  );
}
