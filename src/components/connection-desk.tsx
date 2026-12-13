"use client";

import { useState } from "react";
import { ServiceIcon } from "@/components/brand-icon";
import { connectionExamples } from "@/content";
import "./connection-desk.css";

export function ConnectionDesk() {
  const [selected, setSelected] = useState(0);
  const [active, service, prompt] = connectionExamples[selected] ?? connectionExamples[0];

  return (
    <div className="connection-desk" role="group" aria-label="Example tasks by integration">
      <div className="connection-screen">
        <div aria-live="polite" aria-atomic="true">
          <strong>{service}</strong>
          <p key={active}>{prompt}</p>
        </div>
        <button
          type="button"
          className="connection-knob"
          aria-label="Show next integration"
          onClick={() => setSelected((selected + 1) % connectionExamples.length)}
        >
          <span style={{ transform: `rotate(${(selected / connectionExamples.length) * 360 - 120}deg)` }} />
        </button>
      </div>
      <div className="connection-keys">
        {connectionExamples.map(([key, name], index) => (
          <button
            type="button"
            key={key}
            aria-label={name}
            title={name}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <ServiceIcon name={key} />
          </button>
        ))}
      </div>
    </div>
  );
}
