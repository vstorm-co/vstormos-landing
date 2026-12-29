"use client";

import { Check } from "lucide-react";
import { useState } from "react";

import { Blob } from "@/components/shared/character";

/** An agent asks whether to keep a fact for the whole team. */
export function ApprovalFlow() {
  const [sent, setSent] = useState(false);
  const node = "panel flex items-center gap-2.5 !rounded-2xl py-2.5 pl-2.5 pr-3.5";
  const line = "mx-auto block h-6 w-0.5 bg-ink";
  return (
    <div>
      <div className={`${node} mx-auto w-max`}>
        <b>Every Monday, 09:00</b>
      </div>
      <i aria-hidden className={line} />
      <div className="grid grid-cols-2 gap-3">
        <div className={node}>
          <Blob agent={0} size={30} />
          <b>Read sales</b>
        </div>
        <div className={node}>
          <Blob agent={3} size={30} />
          <b>Check rivals</b>
        </div>
      </div>
      <i aria-hidden className={line} />
      <div className={`${node} mx-auto w-max`}>
        <Blob agent={4} size={30} />
        <b>Write the report</b>
      </div>
      <i aria-hidden className={line} />
      <div className="panel mx-auto flex max-w-[330px] items-center justify-between py-2 pl-4 pr-2">
        <b aria-live="polite">{sent ? "Sent to 12 people" : "Send the report?"}</b>
        <button type="button" onClick={() => setSent(!sent)} className={`key ${sent ? "!bg-mint" : "!bg-ink text-white"}`}>
          {sent ? <Check aria-hidden className="size-[18px]" strokeWidth={2.6} /> : null}
          {sent ? "Done" : "Approve"}
        </button>
      </div>
    </div>
  );
}
