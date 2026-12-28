import { asset } from "@/lib/site";

import type { Agent } from "./agent-stage";
import { stories } from "./team-stories";

/** One night with the selected agent, told in full: nothing plays and nothing has to be pressed. */
export function NightShift({ agent }: { agent: Agent }) {
  const story = stories[agent.team];
  const hours = [
    ["18:00", "You finish for the day.", story.routine],
    ["22:00", ...story.check],
    ["07:00", ...story.handoff],
  ] as const;
  return (
    <section id="after-hours" aria-label="Overnight routine">
      <div className="shift">
        <div className="shift-image" aria-hidden="true">
          <svg width="0" height="0">
            <defs>
              <clipPath id="shift-a" clipPathUnits="objectBoundingBox">
                <path
                  transform="scale(.00390625)"
                  d="M7 214C7 210 8.4 206 10 202L63 70C74 42 98 25 128 25C158 25 182 42 193 70L246 202C255 224 244 240 223 240H196C180 240 172 232 168 216C163 196 148 185 128 185C108 185 93 196 88 216C84 232 76 240 60 240H33C16 240 7 229 7 214Z"
                />
              </clipPath>
            </defs>
          </svg>
          <div className="shift-moon" />
          <div className="shift-mask">
            <img width="640" height="640" src={asset("/crew/desks.jpg")} loading="lazy" alt="" />
          </div>
        </div>
        <div className="shift-copy">
          <strong className="crew-kicker">{agent.agent} · Overnight routine</strong>
          <h2>
            Your team clocks out. <span>AgenticOS keeps working.</span>
          </h2>
          <ol className="shift-hours">
            {hours.map(([time, title, text]) => (
              <li key={time}>
                <time>{time}</time>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
