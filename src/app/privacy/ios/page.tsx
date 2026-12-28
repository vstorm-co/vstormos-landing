import { PrivacyDocument } from "@/components/privacy-document";
import { pageMetadata } from "@/lib/page-meta";
import { asset } from "@/lib/site";

export const metadata = pageMetadata(
  "privacy/ios/",
  "AgenticOS for iOS Privacy Policy",
  "What AgenticOS for iPhone and iPad processes, how it uses the data, and how to manage privacy choices or delete an account.",
);

export default function IosPrivacyPage() {
  return (
    <PrivacyDocument title="AgenticOS for iOS Privacy Policy" path="/privacy/ios/">
      <p>
        This policy covers the AgenticOS by Vstorm app for iPhone and iPad. Vstorm Sp. z o.o. publishes the app.
        The app connects to the AgenticOS workspace you select. Your workspace operator manages the data in
        that workspace and decides which services are enabled. See the{" "}
        <a href={asset("/privacy/")}>AgenticOS Privacy Policy</a> for the platform’s data practices.
      </p>
      <p><a href="#privacy-choices">Privacy choices and account deletion</a></p>

      <h2>What the app processes and why</h2>
      <ul>
        <li><strong>Account and device data.</strong> Name, email address, account ID and sign-in information support authentication and workspace access. If you enable push notifications, your workspace associates an Apple Push Notification service token with your signed-in account and uses the token to deliver notifications through Apple.</li>
        <li><strong>Content you submit.</strong> Prompts, chat messages, files, photos and imported emails are sent to your workspace so it can store and process them. The app can attach photos you choose, and it can receive content you send through the iOS Share Sheet. When enabled, personal memory can use saved preferences to tailor later responses.</li>
        <li><strong>Search history.</strong> Your workspace can keep knowledge-base queries made by agents on your behalf. It uses these records to show what was searched and help administrators assess search quality.</li>
        <li><strong>Voice.</strong> If you use dictation or a voice session, audio may go to the speech or realtime AI provider configured for your workspace. AgenticOS can retain the resulting transcript as conversation content. Any retention by an external voice provider depends on your workspace’s provider and terms.</li>
        <li><strong>Usage and diagnostics.</strong> If deployment diagnostics are enabled, foreground interaction and a workspace-specific account pseudonym help measure usage. The default collector estimates country or region from the network connection and receives grouped technical health and error counts. It does not use GPS for this reporting.</li>
      </ul>
      <p>
        Vstorm does not use the data described in this policy for targeted advertising or advertising
        measurement across other companies’ apps or websites, and does not provide it to data brokers.
      </p>

      <h2>Who can receive data</h2>
      <p>
        Your workspace receives the data you send. If your workspace uses external AI, transcription, search,
        storage or other services, those providers receive the information needed for the features you use.
        Apple handles push delivery when it is enabled. Where Vstorm engages a provider to process personal data,
        Vstorm requires it to protect that data in line with applicable requirements. For providers configured by
        your organization, contact your workspace operator for the applicable safeguards and retention terms.
      </p>

      <h2>How long data is kept</h2>
      <p>
        Workspace content and records follow the workspace operator’s retention settings. For the default
        diagnostics collector, raw activity events are kept for seven days and daily pseudonymous activity and
        aggregates for 90 days. The app can keep an encrypted offline copy of recent workspace content on the
        device for up to seven days. The app clears that offline copy when you sign out or switch organizations.
      </p>

      <h2 id="privacy-choices">Privacy choices and account deletion</h2>
      <ul>
        <li><strong>Manage permissions.</strong> In iOS Settings, select AgenticOS to manage access to the camera, photos and microphone. Use iOS notification settings to turn off push, or use AgenticOS Settings → Notifications to change what the app sends to the phone.</li>
        <li><strong>Revoke access.</strong> In your connected workspace, open Settings → Account &amp; security → Active sessions to revoke a device session. You can also sign out from the app.</li>
        <li><strong>Delete your account.</strong> Sign in to your connected workspace, open Settings → Account, and select <strong>Delete my account</strong>. If your organization manages your account or you cannot sign in, contact its administrator. Deletion removes your account and personal workspace data. Shared records and security logs may be retained under the workspace’s retention rules.</li>
        <li><strong>Request access, correction or export.</strong> Contact your workspace operator about workspace data and how to exercise your rights. To request deletion or exercise other rights for data handled by Vstorm, email <a href="mailto:gdpr@vstorm.co?subject=GDPR%20request">gdpr@vstorm.co</a>. Include the workspace address and the email used to sign in so we can identify the request.</li>
      </ul>
    </PrivacyDocument>
  );
}
