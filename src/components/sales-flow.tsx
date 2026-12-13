"use client";

import { ArrowRight, RotateCcw, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { asset } from "@/lib/site";

const stock = 52;
const unitPrice = 85;
const initialOrder = 40;
const stages = ["Request", "Inventory", "Approval", "Decision"];
type Step = "inquiry" | "stock" | "review" | "approved" | "declined";

function workflow(order: number, automatic: boolean) {
  const count = Math.min(order, stock);
  const total = "£" + (unitPrice * count).toLocaleString("en-GB");
  return {
    inquiry: {
      stage: 0,
      title: "A customer emails Sales.",
      detail: `“Can you quote for ${order} oak chairs, delivered next Tuesday?”`,
      button: "Check stock",
      next: "stock",
    },
    stock: {
      stage: 1,
      title: `${stock} chairs in stock.`,
      detail:
        order > stock
          ? `The order is ${order - stock} short. Quote for the ${stock} available chairs or change the request.`
          : `The warehouse can deliver ${count} chairs on Tuesday. The price list shows £${unitPrice} per chair.`,
      button: order > stock ? "Quote for 52" : "Prepare quote",
      next: "review",
    },
    review: {
      stage: 2,
      title: total + (automatic ? " awaits approval." : " awaits your approval."),
      detail: `${count} oak chairs × £${unitPrice}. ${order > stock ? "This covers part of the order. " : ""}Delivery next Tuesday. The agent has paused before sending.`,
      button: "Approve quote",
      next: "approved",
    },
    approved: {
      stage: 3,
      title: automatic ? "Sales approves the quote." : "The quote can go out.",
      detail: automatic
        ? `The agent sends the ${total} quote for ${count} chairs. The activity log shows who approved it.`
        : `You approved ${count} chairs at ${total}. AgenticOS records the decision in the activity log.`,
      button: "Start again",
      next: "inquiry",
    },
    declined: {
      stage: 3,
      title: "The draft stays with Sales.",
      detail: `You declined the ${total} quote. The agent stops here. The customer receives no email.`,
      button: "Try again",
      next: "inquiry",
    },
  } as const;
}

const duration = { inquiry: 2600, stock: 3000, review: 3400, approved: 3900, declined: 3400 };

export function SalesFlow() {
  const [step, setStep] = useState<Step>("inquiry");
  const [order, setOrder] = useState(initialOrder);
  const track = useRef<HTMLDivElement>(null);
  const visible = useInView(track, { amount: 0.46 });
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<"auto" | "paused" | "manual">("auto");
  const automatic = !reduced && mode !== "manual";
  const current = workflow(order, automatic)[step];
  const playing = automatic && mode === "auto";
  const running = playing && visible;

  useEffect(() => {
    if (!running) return;
    let timer: number | undefined;
    function schedule() {
      window.clearTimeout(timer);
      if (!document.hidden) timer = window.setTimeout(() => setStep(current.next), duration[step]);
    }
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [running, step, current.next]);

  function restart(next: "auto" | "manual") {
    setStep("inquiry");
    setOrder(initialOrder);
    setMode(next);
  }

  return (
    <section
      className="sales-flow"
      id="sales-flow"
      data-step={step}
      data-auto={automatic}
      data-running={running}
      aria-label="Sales workflow example"
    >
      <div className="sales-head">
        <h2>
          From an email <span>to a quote.</span>
        </h2>
        <p>Your agent checks inventory and prepares a quote. A sales rep decides whether to send it.</p>
      </div>
      <div className="sales-track" ref={track} aria-hidden="true">
        {["station", "left", "right", "parcel", "piston"].map((part) => (
          <img
            key={part}
            className={"sales-" + part}
            src={asset("/crew/" + (part === "left" || part === "right" ? "arms" : part) + ".webp")}
            alt=""
            loading="lazy"
            width={2304}
            height={832}
          />
        ))}
      </div>
      <div className="sales-desk">
        <ol className="sales-stages" aria-label="Order progress">
          {stages.map((label, position) => (
            <li
              key={label}
              data-complete={position < current.stage}
              aria-current={position === current.stage ? "step" : undefined}
            >
              {label}
            </li>
          ))}
        </ol>
        <div className="sales-panel">
          <div aria-live={automatic ? "off" : "polite"} aria-atomic="true">
            <div key={step}>
              <h3>{current.title}</h3>
              <p>{current.detail}</p>
            </div>
          </div>
          {!automatic && step === "inquiry" && (
            <label className="sales-count">
              <span>
                Order size <strong>{order} chairs</strong>
              </span>
              <input
                aria-label="Order size"
                type="range"
                min={10}
                max={80}
                value={order}
                aria-valuetext={order + " chairs"}
                onChange={(event) => setOrder(event.target.valueAsNumber)}
              />
            </label>
          )}
          {automatic ? (
            <div className="sales-player">
              <button type="button" className="sales-manual" onClick={() => restart("manual")}>
                Try it yourself
              </button>
              <button
                type="button"
                className="sales-play"
                onClick={() => setMode(playing ? "paused" : "auto")}
                aria-label={playing ? "Pause sales workflow" : "Play sales workflow"}
              >
                {playing ? (
                  <Pause size={17} fill="currentColor" aria-hidden />
                ) : (
                  <Play size={17} fill="currentColor" aria-hidden />
                )}
              </button>
            </div>
          ) : (
            <div className="sales-actions">
              <button
                type="button"
                onClick={() => {
                  if (current.next === "inquiry") setOrder(initialOrder);
                  setStep(current.next);
                }}
              >
                {current.button}
                {current.next === "inquiry" ? (
                  <RotateCcw aria-hidden size={18} />
                ) : (
                  <ArrowRight aria-hidden size={18} />
                )}
              </button>
              {step === "review" && (
                <button type="button" onClick={() => setStep("declined")}>
                  Decline
                </button>
              )}
              {step === "stock" && (
                <button type="button" onClick={() => setStep("inquiry")}>
                  Edit order
                </button>
              )}
              {!reduced && (
                <button
                  type="button"
                  aria-label="Resume sales workflow"
                  title="Resume automatic playback"
                  onClick={() => restart("auto")}
                >
                  <Play size={17} fill="currentColor" aria-hidden />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
