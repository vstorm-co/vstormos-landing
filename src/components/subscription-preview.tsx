"use client";

import { useState } from "react";
import { Ellipsis, Search } from "lucide-react";
import { ServiceIcon, type LogoName } from "@/components/brand-icon";
import { asset } from "@/lib/site";

const providers = [
  ["claude", "Claude Code (Pro, Max)", true],
  ["openai", "ChatGPT (Codex)", true],
  ["antigravity", "Google Antigravity", false],
  ["grok", "Grok (xAI)", false],
  ["kimi", "Kimi Code (kimi.com)", false],
  ["kimi", "Kimi Code (kimi.ai)", false],
  ["devin", "Devin", false],
  ["meta", "Meta AI", false],
] as const satisfies readonly (readonly [LogoName, string, boolean])[];

const views = [
  {
    title: "Personal chats",
    text: "Connect a plan in Settings. It follows you into your own chats.",
  },
  {
    title: "Workflows",
    text: "The invoice check uses a company model, even when the team is offline.",
    image: "highlight-workflows",
    alt: "The Invoice checks workflow branches to a review or a matched payment.",
  },
  {
    title: "Spend",
    text: "See which agents used the most of your company budget.",
    image: "spend",
    alt: "Activity shows daily spend and a breakdown by agent for Northwind Labs.",
  },
] as const;

/** A non-interactive excerpt of the Settings table. Only the three view controls change the example. */
function Accounts() {
  return (
    <div className="accounts-window">
      <div className="accounts-crumb">
        <img src={asset("/agenticos.svg")} width={95} alt="AgenticOS" />
        Settings <span>/</span> Subscriptions
      </div>
      <div className="accounts-body">
        <p>Subscription accounts</p>
        <div className="accounts-search">
          <Search size={14} /> Search subscriptions...
        </div>
        <table>
          <thead>
            <tr>
              <th>Provider</th>
              <th>Account</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {providers.map(([logo, name, connected]) => (
              <tr key={name}>
                <th scope="row">
                  <span>
                    <ServiceIcon name={logo} className="size-4 shrink-0" />
                    {name}
                  </span>
                </th>
                <td>{connected ? "Ana Reed" : "Not connected"}</td>
                <td>{connected && <span>Connected</span>}</td>
                <td>
                  {connected ? (
                    <span>
                      Add account <Ellipsis size={13} />
                    </span>
                  ) : (
                    <span>Connect</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function SubscriptionPreview() {
  const [view, setView] = useState<(typeof views)[number]>(views[0]);
  return (
    <div className="account-scene">
      <div
        role="group"
        aria-label="Model usage examples"
        className="account-switch"
      >
        {views.map((v) => (
          <button
            type="button"
            key={v.title}
            aria-pressed={view === v}
            onClick={() => setView(v)}
          >
            {v.title}
          </button>
        ))}
      </div>
      <div className="account-stage" aria-live="polite">
        <div key={view.title} className="account-frame">
          {"image" in view ? (
            <a
              href={asset("/screens/" + view.image + ".webp")}
              target="_blank"
              rel="noreferrer"
            >
              <img
                alt={view.alt}
                src={asset("/screens/" + view.image + ".webp")}
                width={1600}
                height={1000}
              />
              <span>Open full size ↗</span>
            </a>
          ) : (
            <Accounts />
          )}
        </div>
        <p>{view.text}</p>
      </div>
    </div>
  );
}
