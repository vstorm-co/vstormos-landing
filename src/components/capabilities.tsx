"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/ui";
import { capabilityGroups, links } from "@/content";
import { asset } from "@/lib/site";

export function Capabilities() {
  const [group, setGroup] = useState<(typeof capabilityGroups)[number]>(capabilityGroups[0]);
  return (
    <section id="capabilities" className="kit" aria-labelledby="kit-title">
      <Reveal className="kit-show">
        <div className="kit-copy">
          <span className="crew-kicker">39 built-in capabilities</span>
          <h2 id="kit-title">
            Choose what each <span>agent can do.</span>
          </h2>
          <p>
            Give an agent the tools it needs. Test them in a draft before you share it. You can also connect
            an MCP server or add your own Python code.
          </p>
          <a className="more-link" href={links.capabilities} target="_blank" rel="noreferrer">
            All capabilities and settings <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>

        <div className="kit-stage" aria-hidden="true">
          {capabilityGroups.map(({ art }) => (
            <img
              key={art}
              data-selected={group.art === art}
              src={asset(`/crew/${art}.webp`)}
              alt=""
              width={972}
              height={836}
              decoding="async"
              loading="lazy"
            />
          ))}
        </div>
      </Reveal>
      <Reveal className="kit-console">
        <div className="kit-buttons" role="group" aria-label="Choose a capability group">
          {capabilityGroups.map((item) => (
            <button
              type="button"
              key={item.art}
              aria-controls="kit-detail"
              aria-pressed={group.art === item.art}
              onClick={() => setGroup(item)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div id="kit-detail" className="kit-detail">
          <div aria-live="polite" aria-atomic="true">
            <div key={group.art} className="scene-in">
              <h3>{group.title}</h3>
              <p>{group.body}</p>
            </div>
          </div>
          <details key={group.art}>
            <summary>
              {group.names.length} {group.names.length === 1 ? "capability" : "capabilities"}{" "}
              <ChevronDown size={16} aria-hidden />
            </summary>
            <ul>
              {group.names.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </details>
        </div>
      </Reveal>
    </section>
  );
}
