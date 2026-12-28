"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { useAgentTurn } from "./use-agent-turn";
import { TeamDial } from "./team-dial";
import { LaunchFilm } from "@/components/launch-film";
import { cloud } from "@/content";
import { asset } from "@/lib/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export const agents = [
  {
    team: "Finance",
    agent: "Finance Analyst",
    character: "atlas",
    avatar: "mist-mint",
    task: "Check invoices",
    headline: ["One invoice.", "Pay it once."],
    story:
      "Before you approve a bill, ask your finance agent to check the ledger. It links to the payment that matches the invoice.",
    result: "$7,600 already paid",
    question: "Can I pay this invoice?",
    answer: "You already paid it on March 21.",
    detail: "The supplier, invoice number and amount match a payment in the ledger.",
    source: "March payments",
    record: "INV-0087",
    value: "$7,600",
  },
  {
    team: "Support",
    agent: "Support Desk",
    character: "nova",
    avatar: "peach",
    task: "Draft replies",
    headline: ["Two charges.", "One refund?"],
    story:
      "A customer says they paid twice. Your support agent checks the refund policy and drafts a reply for you to review.",
    result: "Refund within 14 days",
    question: "I was charged twice. Can I get a refund?",
    answer: "Yes, within 14 days of the charge.",
    detail:
      "The duplicate charge falls inside the refund window. Check both charges on the Billing page before issuing a refund.",
    source: "Refund policy",
    record: "Billing",
    value: "14 days",
  },
  {
    team: "Operations",
    agent: "Dispatch",
    character: "lumi",
    avatar: "lavender",
    task: "Plan shipments",
    headline: ["Four hours", "earlier."],
    story:
      "An urgent order comes in. Your agent finds an earlier pickup in the carrier’s schedule and shows you the slot before you rebook.",
    result: "12:30 pickup available",
    question: "Can we pick up the shipment earlier?",
    answer: "A 12:30 pickup is available.",
    detail:
      "That’s four hours earlier than the current booking. Check the dispatch schedule before you change the pickup.",
    source: "Dispatch schedule",
    record: "Pickup 4821",
    value: "12:30",
  },
  {
    team: "People",
    agent: "People Partner",
    character: "pip",
    avatar: "mist-mint",
    task: "Explain policies",
    headline: ["A train ticket.", "Who signs off?"],
    story:
      "Ask in chat before you book. Your agent finds the fare limit and points to the exact page in your travel policy.",
    result: "Approval above £150",
    question: "Do I need approval for a train ticket?",
    answer: "Only if the fare is over £150.",
    detail:
      "Book a standard class ticket for trips under four hours. Keep the receipt for your expense claim.",
    source: "Travel policy",
    record: "Page 4",
    value: "£150",
  },
  {
    team: "Sales",
    agent: "Sales Assistant",
    character: "milo",
    avatar: "peach",
    task: "Prepare quotes",
    headline: ["40 chairs.", "One quote."],
    story:
      "Your sales agent checks stock and delivery, calculates the total from your price list and leaves the quote for you to approve.",
    result: "£3,400 quote ready",
    question: "Can we supply 40 oak chairs next Tuesday?",
    answer: "Yes. There are 52 in stock.",
    detail:
      "The unit price is £85. I’ve prepared a quote for 40 chairs with Tuesday delivery. It’s ready for your approval.",
    source: "Price list",
    record: "Oak chair",
    value: "£3,400",
  },
] as const;

export type Agent = (typeof agents)[number];

export function Character({
  name,
  priority = false,
  children,
}: {
  name: Agent["character"];
  priority?: boolean;
  children?: ReactNode;
}) {
  return (
    <span className="crew-body" aria-hidden="true">
      <img
        src={asset("/crew/" + name + ".webp")}
        alt=""
        width={900}
        height={900}
        draggable={false}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
      {children}
    </span>
  );
}

export function AgentStage({ selected, choose }: { selected: Agent; choose: (agent: Agent) => void }) {
  const stage = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const reduced = useReducedMotion();
  const index = agents.indexOf(selected);
  const turn = useAgentTurn(selected.character, reduced);
  const change = (step: number) =>
    choose(agents[(index + step + agents.length) % agents.length] ?? agents[0]);

  function look(event?: PointerEvent<HTMLDivElement>) {
    if (!stage.current || reduced || event?.pointerType === "touch") return;
    const rect = stage.current.getBoundingClientRect();
    const x = event ? (event.clientX - rect.left) / rect.width - 0.5 : 0;
    const y = event ? (event.clientY - rect.top) / rect.height - 0.5 : 0;
    stage.current.style.setProperty("--look-x", String(x * 2));
    stage.current.style.setProperty("--look-y", String(y * 2));
  }

  return (
    <section id="top" className="crew-intro" aria-label="Meet the team">
      <div
        className="crew-stage"
        data-light={selected.character}
        ref={stage}
        role="region"
        aria-roledescription="carousel"
        aria-label="AI agents"
        onPointerMove={look}
        onPointerLeave={() => look()}
        onPointerDown={(event) => {
          suppressClick.current = false;
          if (
            event.pointerType === "touch" &&
            event.target instanceof Element &&
            !event.target.closest("dialog, .workbench-dial")
          )
            start.current = event.clientX;
        }}
        onPointerCancel={() => {
          start.current = null;
        }}
        onPointerUp={(event) => {
          if (start.current === null) return;
          const distance = event.clientX - start.current;
          start.current = null;
          if (Math.abs(distance) > 46) {
            change(distance < 0 ? 1 : -1);
            suppressClick.current = true;
          }
        }}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail) {
            event.stopPropagation();
            event.preventDefault();
          }
          suppressClick.current = false;
        }}
        onKeyDown={(event) => {
          if (event.target instanceof Element && event.target.closest("dialog")) return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            change(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div className="crew-intro-copy">
          <h1 className="crew-title">
            AI agents for <br />
            your whole <strong>company.</strong>
          </h1>
          <p>
            AgenticOS checks invoices, drafts replies and prepares quotes using your company’s tools and
            files. You decide what needs approval.
          </p>
          <div className="crew-links">
            <a href={cloud.checkout} target="_blank" rel="noreferrer">
              {cloud.cta} <ArrowUpRight aria-hidden size={18} />
            </a>
            <LaunchFilm />
          </div>
          <div className="crew-offer">
            <strong>{cloud.price} per person a month.</strong> {cloud.setup}{" "}
            <a href={asset("/cloud/")}>See what’s included</a>
            <span>
              Have your own server? <a href="#quickstart">Run it free</a>
            </span>
          </div>
        </div>

        <div className="workbench" ref={turn.bench}>
          <div className="workbench-console">
            <img
              src={asset("/crew/desk.webp")}
              width={1728}
              height={1296}
              draggable={false}
              fetchPriority="high"
              alt=""
            />
            <div className="crew-profile" aria-live="polite" aria-atomic="true">
              <div className="crew-bio" key={selected.team}>
                <a href="#in-action">
                  {selected.agent}
                  <ArrowDownRight aria-hidden />
                </a>
                <p>{selected.result}</p>
              </div>
            </div>
            <TeamDial
              index={index}
              count={agents.length}
              onSelect={(position) => choose(agents[position] ?? agents[0])}
            />
            <span className="workbench-flare" aria-hidden="true" key={selected.team} />
          </div>
          <button
            type="button"
            className="crew-player"
            aria-label="Previous agent"
            title="Previous agent"
            onClick={() => change(-1)}
          >
            <span className="crew-handoff" key={selected.team}>
              <Character name={selected.character} priority>
                <canvas ref={turn.surface} width={turn.size} height={turn.size} hidden />
              </Character>
            </span>
          </button>
          <a className="crew-prompt" href="#in-action">
            <span key={selected.team}>{selected.question}</span>
            <ArrowDownRight aria-hidden size={18} />
          </a>
        </div>

        <div className="crew-steps" role="group" aria-label="Choose a team">
          {agents.map((agent) => (
            <button
              aria-pressed={selected === agent}
              type="button"
              key={agent.team}
              aria-label={"Select " + agent.team}
              onClick={() => choose(agent)}
            >
              <Character name={agent.character} />
              <span className="crew-label">
                {agent.team === "Operations" ? (
                  <>
                    <span>Operations</span>
                    <span className="crew-short">Ops</span>
                  </>
                ) : (
                  agent.team
                )}
                <small>{agent.task}</small>
              </span>
            </button>
          ))}
        </div>
        <a className="crew-answer" href="#in-action">
          <span key={selected.team}>{selected.result}</span>
          <strong>
            See chat <ArrowDownRight aria-hidden size={16} />
          </strong>
        </a>
      </div>
    </section>
  );
}
