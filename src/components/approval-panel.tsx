"use client";

import { useState } from "react";
import { asset } from "@/lib/site";

const actions = ["Read the price list", "Send a quote", "Issue a refund"];

export function ApprovalPanel() {
  const [reviews, setReviews] = useState(new Set(actions.slice(1)));
  return (
    <div className="approval-example">
      <img alt="" src={asset("/crew/point.webp")} width={1720} height={664} loading="lazy" />
      <fieldset>
        <legend>Require approval</legend>
        {actions.map((action) => (
          <label key={action}>
            {action}
            <button
              type="button"
              role="switch"
              aria-label={action}
              aria-checked={reviews.has(action)}
              onClick={() => {
                const next = new Set(reviews);
                if (next.has(action)) next.delete(action);
                else next.add(action);
                setReviews(next);
              }}
            />
          </label>
        ))}
        <p aria-live="polite">
          {reviews.size === 0
            ? "All three actions can run without review."
            : reviews.size === 1
              ? "One action waits for your approval."
              : reviews.size + " actions wait for your approval."}
        </p>
      </fieldset>
    </div>
  );
}
