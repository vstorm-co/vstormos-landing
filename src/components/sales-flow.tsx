"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { asset } from "@/lib/site";

const steps = [
  {
    id: "inquiry",
    stage: "Request",
    title: "A customer emails Sales.",
    detail: "“Can you quote for 40 oak chairs, delivered next Tuesday?”",
    duration: 3200,
  },
  {
    id: "stock",
    stage: "Inventory",
    title: "The agent checks the warehouse.",
    detail: "52 chairs in stock, £85 each on the price list. Tuesday delivery works.",
    duration: 3400,
  },
  {
    id: "review",
    stage: "Approval",
    title: "A £3,400 quote is ready.",
    detail: "The agent stops here. Nothing reaches the customer until a sales rep approves it.",
    duration: 3800,
  },
  {
    id: "approved",
    stage: "Sent",
    title: "Sales approves. The quote goes out.",
    detail: "The activity log shows who approved it and when.",
    duration: 4400,
  },
] as const;

/** Plays by itself while it is on screen; people who prefer less motion see the finished order. */
export function SalesFlow() {
  const [playing, setPlaying] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const visible = useInView(track, { amount: 0.3 });
  const reduced = useReducedMotion();
  const position = reduced ? steps.length - 1 : playing;
  const running = visible && !reduced;
  const current = steps[position] ?? steps[0];

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setPlaying((position + 1) % steps.length), current.duration);
    return () => window.clearTimeout(timer);
  }, [running, position, current.duration]);

  return (
    <section
      className="sales-flow"
      id="sales-flow"
      data-step={current.id}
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
          {steps.map((step, index) => (
            <li
              key={step.id}
              data-complete={index < position}
              aria-current={index === position ? "step" : undefined}
            >
              {step.stage}
            </li>
          ))}
        </ol>
        <div className="sales-panel" key={current.id}>
          <h3>{current.title}</h3>
          <p>{current.detail}</p>
        </div>
      </div>
    </section>
  );
}
