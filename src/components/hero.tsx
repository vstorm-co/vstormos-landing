"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  FileText,
  Plus,
  ArrowUp,
} from "lucide-react";
import { LaunchFilm } from "@/components/launch-film";
import { Mark, ServiceIcon, providerGlyph } from "@/components/brand-icon";
import { GithubStars } from "@/components/github-stars";
import { AAIF_AWARD_SOURCE } from "@/components/recognition";
import { ButtonLink } from "@/components/ui";
import { heroModels, vstorm } from "@/content";
import { asset, assetSet } from "@/lib/site";
import "./launch.css";

const examples = [
  {
    team: "Finance",
    agent: "Finance Analyst",
    avatar: "mist-mint",
    question: "Can I pay this invoice?",
    answer: "You already paid it on March 21.",
    detail:
      "The supplier, invoice number and amount match a payment in the ledger.",
    source: "March payments",
    record: "INV-0087",
    value: "$7,600",
  },
  {
    team: "Support",
    agent: "Support Desk",
    avatar: "peach",
    question: "I was charged twice. Can I get a refund?",
    answer: "Yes, within 14 days of the charge.",
    detail:
      "Billing checked the refund policy. Both charges are on your Billing page.",
    source: "Refund policy",
    record: "Billing",
    value: "14 days",
  },
  {
    team: "Operations",
    agent: "Dispatch",
    avatar: "lavender",
    question: "Can we pick up the shipment earlier?",
    answer: "A 12:30 pickup is available.",
    detail:
      "That’s four hours earlier than the current booking. Check the dispatch schedule before you change the pickup.",
    source: "Dispatch schedule",
    record: "Pickup 4821",
    value: "12:30",
  },
] as const;

function ExampleChat() {
  const [selected, setSelected] = useState<(typeof examples)[number]>(
    examples[0],
  );

  return (
    <div className="launch-demo">
      <div className="launch-sun" aria-hidden />
      <img
        className="launch-mascot"
        src={asset("/images/blobby-a.webp")}
        alt=""
        width="550"
        height="550"
      />
      <div
        className="launch-window"
        role="group"
        aria-label="Example conversation"
      >
        <div className="launch-toolbar">
          <span className="launch-dots" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span>agenticos.your-company.com</span>
        </div>
        <div className="launch-room" aria-live="polite" aria-atomic="true">
          <div className="launch-thread" key={selected.team}>
            <div className="launch-question">{selected.question}</div>
            <div className="launch-agent">
              <img
                src={asset("/images/" + selected.avatar + ".webp")}
                alt=""
                width="36"
                height="36"
              />
              {selected.agent}
            </div>
            <p className="launch-answer">{selected.answer}</p>
            <p className="launch-detail">{selected.detail}</p>
            <div className="launch-record">
              <FileText size={22} strokeWidth={1.7} aria-hidden />
              <div>
                {selected.source}
                <small>{selected.record}</small>
              </div>
              <strong>{selected.value}</strong>
              <Check color="#167d63" size={18} strokeWidth={2.25} aria-hidden />
            </div>
          </div>
          <div className="launch-composer" aria-hidden>
            <Plus size={16} /> Reply to {selected.agent}… <ArrowUp size={25} />
          </div>
        </div>
      </div>
      <div
        role="group"
        aria-label="Choose a team example"
        className="launch-teams"
      >
        {examples.map((item) => (
          <button
            key={item.team}
            type="button"
            aria-pressed={selected === item}
            onClick={() => setSelected(item)}
          >
            {item.team}
          </button>
        ))}
      </div>
    </div>
  );
}

function ModelList() {
  return (
    <ul className="flex items-center gap-10">
      {heroModels.map((model) => (
        <li
          key={model.name}
          className="flex shrink-0 items-center gap-2 font-display text-[15px] font-medium"
        >
          <Mark
            glyph={providerGlyph(model.provider)}
            mono
            className="size-[18px]"
          />
          {model.name}
        </li>
      ))}
    </ul>
  );
}

export function Hero() {
  return (
    <section id="top" className="launch-hero">
      <img
        className="launch-sky"
        src={asset("/images/night-3200.webp")}
        srcSet={assetSet(
          "/images/night-1600.webp 1600w, /images/night-3200.webp 3200w",
        )}
        sizes="100vw"
        alt=""
        fetchPriority="high"
      />
      <div className="launch-valley" aria-hidden />
      <svg
        className="launch-hills"
        aria-hidden
        viewBox="0 0 1600 300"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="launch-lilac" x2="1" y2="0.05">
            <stop stopColor="#2b2069" />
            <stop offset=".65" stopColor="#6753ef" />
            <stop offset="1" stopColor="#b89efd" />
          </linearGradient>
          <linearGradient id="launch-indigo" x2="1" y2=".6">
            <stop stopColor="#130f2c" />
            <stop offset=".62" stopColor="#211955" />
            <stop offset="1" stopColor="#4835c9" />
          </linearGradient>
        </defs>
        <path
          d="M0 119 C510 43 920 353 1600 18V301H0Z"
          fill="url(#launch-lilac)"
        />
        <path
          d="M0 134 C510 52 920 366 1600 39V301H0Z"
          fill="url(#launch-indigo)"
        />
        <path d="M0 159 C520 69 940 394 1600 74V301H0Z" fill="#100e25" />
        {[0, 4, 8, 24].map((dy) => (
          <path
            key={dy}
            d="M0 119 C510 43 920 353 1600 18"
            transform={"translate(0 " + dy + ")"}
            stroke="#ece4ff"
            strokeOpacity={dy ? 0.22 : 0.8}
            fill="none"
          />
        ))}
      </svg>
      <div className="launch-layout">
        <div className="launch-copy">
          <a className="launch-kicker" href={asset("/product/")}>
            <span /> Open source <i /> Self-hosted{" "}
            <ArrowUpRight size={14} aria-hidden />
          </a>
          <h1>
            AI agents for <br />
            your <em>whole</em> <br />
            <em>company.</em>
          </h1>
          <p>
            Give agents your company’s knowledge and tools. Put them to work on
            your own servers. You decide what needs approval.
          </p>
          <div className="launch-actions">
            <ButtonLink href="#quickstart" tone="white" className="h-12 px-6">
              Get started free{" "}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </ButtonLink>
            <LaunchFilm />
          </div>
          <div className="launch-help">
            <a href={vstorm.contact}>
              Book a demo <ArrowUpRight size={15} aria-hidden />
            </a>
            <i /> Apache-2.0 <i /> <span>Built on Pydantic AI</span>
          </div>
        </div>
        <ExampleChat />
      </div>
      <div className="launch-foot">
        <a href="#subscriptions">
          Use the models and subscriptions you already have
          <ChevronDown size={16} aria-hidden />
        </a>
        <div className="launch-models" aria-hidden>
          <div className="launch-track">
            <ModelList />
            <ModelList />
          </div>
        </div>
      </div>
    </section>
  );
}

export function RecognitionStrip() {
  return (
    <div className="launch-recognition">
      <a href={AAIF_AWARD_SOURCE} target="_blank" rel="noreferrer">
        <Award size={18} aria-hidden />
        AAIF Open Agentic AI Innovation Award 2026{" "}
        <ArrowUpRight size={15} aria-hidden />
      </a>
      <a
        href="https://www.ycombinator.com/rfs"
        target="_blank"
        rel="noreferrer"
      >
        <ServiceIcon name="ycombinator" className="size-4 rounded-[3px]" />
        Multiplayer AI · YC Fall 2026 RFS <ArrowUpRight size={15} aria-hidden />
      </a>
      <GithubStars tone="dark" />
    </div>
  );
}
