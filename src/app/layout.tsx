import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import "./globals.css";

import { cloud, links, RELEASE, surfaces, vstorm } from "@/content";
import { PAGE_URL } from "@/lib/site";

// Vendored (OFL 1.1), so the build never fetches a font.
const geist = localFont({
  src: [{ path: "./fonts/geist-latin-wght-normal.woff2", weight: "100 900" }],
  variable: "--font-geist",
  display: "swap",
});

// Its own family, so the browser fetches it only for a letter the first one lacks, as in "Wrocław".
const geistExt = localFont({
  src: [{ path: "./fonts/geist-latin-ext-wght-normal.woff2", weight: "100 900" }],
  variable: "--font-geist-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});

const geistMono = localFont({
  src: [{ path: "./fonts/geist-mono-latin.woff2", weight: "400 500" }],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

const title = "AgenticOS: open-source AI agents for your whole company";
const description =
  "Put AI agents to work in your own files and tools. They build apps, tables and workflows, and ask before they act. Open source and self-hosted, or run for you.";
const ogImage = {
  url: "/images/og.jpg",
  width: 1200,
  height: 630,
  alt: "Put an agent on it. Five AgenticOS agents sit on top of a chat window.",
};

export const metadata: Metadata = {
  metadataBase: new URL(`${PAGE_URL}/`),
  title: { default: title, template: "%s · AgenticOS" },
  description,
  applicationName: "AgenticOS",
  category: "technology",
  keywords: [
    "AgenticOS",
    "AI agents",
    "AI teammates",
    "AI agent platform for business",
    "self-hosted AI agents",
    "shadow AI",
    "use Claude subscription for agents",
    "ChatGPT subscription without API key",
    "Claude Code for teams",
    "ChatGPT Enterprise alternative",
    "Copilot Studio alternative",
    "open-source agent platform",
    "agent layer",
    "on-premise AI",
    "local LLM",
    "MCP",
    "Model Context Protocol",
    "RAG",
    "Pydantic AI",
    "AI governance",
    "Vstorm",
  ],
  authors: [{ name: "Vstorm", url: "https://vstorm.co" }],
  creator: "Vstorm",
  publisher: "Vstorm",
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    url: "./",
    siteName: "AgenticOS",
    locale: "en_US",
    title,
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    site: "@VstormCommunity",
    title,
    description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/*
 * Structured data for search engines and answer engines: who makes it, what it
 * is and what it costs. Every value is a fact the page itself states; each page
 * adds its own FAQ.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vstorm.co/#organization",
      name: "Vstorm",
      url: "https://vstorm.co",
      logo: `${PAGE_URL}/vstorm-logo.svg`,
      email: vstorm.email,
      sameAs: [vstorm.linkedin, vstorm.x, vstorm.github],
      award: "Open Agentic AI Innovation Award 2026 — Agentic AI Foundation",
      subjectOf: {
        "@type": "Article",
        url: "https://aaif.io/blog/winners-of-the-first-aaif-annual-technical-excellence-awards",
      },
      memberOf: {
        "@type": "Organization",
        name: "Agentic AI Foundation",
        url: "https://aaif.io/",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${PAGE_URL}/#website`,
      url: `${PAGE_URL}/`,
      name: "AgenticOS",
      inLanguage: "en",
      publisher: { "@id": "https://vstorm.co/#organization" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${PAGE_URL}/#software`,
      name: "AgenticOS",
      description,
      url: `${PAGE_URL}/`,
      image: `${PAGE_URL}/crew/social.jpg`,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "AI agent platform",
      operatingSystem: "Web browser; desktop on macOS, Windows and Linux",
      softwareVersion: RELEASE,
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      downloadUrl: links.downloads,
      installUrl: links.install,
      softwareHelp: { "@type": "CreativeWork", url: links.docs },
      featureList: [
        "Built-in capabilities: knowledge search with citations, a real web browser, a code sandbox, a coding agent (Claude Code or Codex), telephone calls, drawings, charts, apps, subagents, guardrails",
        "4,700+ MCP servers in the gallery",
        "Visual workflows, virtual tables, routines and voice calls",
        "28 model providers, local models through Ollama and vLLM, and each person's own subscriptions: Claude (Pro, Max), ChatGPT (Codex), Google Antigravity, Grok, Kimi Code and coding plan keys",
        "Projects: shared files, instructions and a sandbox, with several people and agents in one live chat",
        `${surfaces.join(", ")}, desktop and phone apps`,
        "Budgets checked before each model call, approvals, built-in and custom roles, a hash-chained audit log",
        "Company sign-in through OIDC, LDAP and Kerberos",
      ],
      isAccessibleForFree: true,
      offers: [
        {
          "@type": "Offer",
          name: "Self-hosted",
          price: "0",
          priceCurrency: "USD",
          url: links.install,
          description: "Apache-2.0 licence, no seat fee; implementation by Vstorm on request",
        },
        {
          "@type": "Offer",
          name: "AgenticOS Cloud",
          price: String(cloud.seatPrice),
          priceCurrency: "USD",
          url: `${PAGE_URL}/cloud/`,
          description: "A private server set up and run by Vstorm, per person a month; AI models not included",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: String(cloud.seatPrice),
            priceCurrency: "USD",
            unitText: "person",
            billingDuration: "P1M",
          },
        },
      ],
      author: { "@id": "https://vstorm.co/#organization" },
      sameAs: [links.repo, vstorm.agenticos],
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistExt.variable} ${geistMono.variable}`}>
      <head>
        {/* Inline, because the browser decides on a page transition before it has read the stylesheet. */}
        <style>{"@view-transition{navigation:auto}@media (prefers-reduced-motion:reduce){@view-transition{navigation:none}}"}</style>
      </head>
      <body>
        <script
          type="application/ld+json"
          // Static, built from constants in this file; nothing a visitor sends reaches it.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
