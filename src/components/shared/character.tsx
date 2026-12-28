import { useId } from "react";

/** The five agents the page follows, in the order every index on the site uses. */
export const AGENTS = [
  { name: "Analyst", color: "#bbd1ff", shade: "#4f3fd9" },
  { name: "Support", color: "#ff9fc6", shade: "#c2337a" },
  { name: "Developer", color: "#ffc24b", shade: "#a86400" },
  { name: "Researcher", color: "#5fe0b4", shade: "#0c7f5c" },
  { name: "Writer", color: "#ffa767", shade: "#b4500f" },
] as const;

export type AgentIndex = 0 | 1 | 2 | 3 | 4;
export const AGENT_INDEXES: readonly AgentIndex[] = [0, 1, 2, 3, 4];

const BODY =
  "M84.91 51.44C84.91 71.47 72.07 83.63 50.89 83.63C29.72 83.63 16.87 71.47 16.87 51.44C16.87 31.41 29.72 19.26 50.89 19.26C72.07 19.26 84.91 31.41 84.91 51.44Z";

/** A small flat agent, as it appears in chats and lists. Decorative. */
export function Blob({ agent, color, size, delay = 0 }: { agent?: AgentIndex; color?: string; size: number | string; delay?: number }) {
  return (
    <svg viewBox="16 18 70 67" width={size} height={size} aria-hidden className="block flex-none">
      <path fill={color ?? AGENTS[agent ?? 0].color} d={BODY} />
      <g className="eye" style={{ animationDelay: `-${delay}s` }} fill="#0b0f18">
        <rect x="40.5" y="37.3" width="6.5" height="16.2" rx="3.25" />
        <rect x="58" y="35.7" width="7.2" height="19.8" rx="3.6" />
      </g>
    </svg>
  );
}

function Behind({ agent }: { agent: AgentIndex }) {
  return agent === 0 ? <circle cx="33" cy="25" r="13.5" fill="#ff8a4c" /> : null;
}

/** What tells the agents apart: a hill, a headset, a hard hat, glasses and a pencil. */
function Outfit({ agent }: { agent: AgentIndex }) {
  switch (agent) {
    case 0:
      return null;
    case 1:
      return (
        <>
          <path d="M20 48C18 6 84 6 82 48" fill="none" stroke="#23262f" strokeWidth="4.2" />
          <rect x="12" y="41" width="10" height="20" rx="5" fill="#23262f" />
          <rect x="80" y="41" width="10" height="20" rx="5" fill="#23262f" />
          <path d="M84 60C83 70 74 70 68 68" fill="none" stroke="#23262f" strokeWidth="2.6" />
          <ellipse cx="66" cy="67.5" rx="4" ry="2.8" fill="#23262f" />
        </>
      );
    case 2:
      return (
        <>
          <path d="M24 31C25 3 77 3 78 31z" fill="#d5def4" />
          <path d="M45 9.5h12V31H45z" fill="#a9b8df" />
          <rect x="16" y="28.5" width="70" height="6.5" rx="3.25" fill="#b9c6e8" />
        </>
      );
    case 3:
      return (
        <>
          <g fill="#fff" fillOpacity=".55" stroke="#1b2a3a" strokeWidth="3">
            <circle cx="42.5" cy="45.5" r="11.5" />
            <circle cx="66" cy="45.5" r="11.5" />
          </g>
          <path d="M31 44l-13-3M77.5 44l7-2" stroke="#1b2a3a" strokeWidth="3" fill="none" />
        </>
      );
    case 4:
      return (
        <g transform="rotate(-24 80 32)">
          <rect x="76.5" y="12" width="7" height="34" fill="#ffd84d" />
          <path d="M76.5 12h7l-3.500-8z" fill="#f6dfc0" />
          <path d="M78.8 6.7h2.4L80 4z" fill="#23262f" />
          <rect x="76.5" y="43" width="7" height="6" fill="#f0618f" />
        </g>
      );
  }
}

/** An agent drawn in full, with light on it and its outfit. Fills the width of its box. Decorative. */
export function Character({ agent, className = "" }: { agent: AgentIndex; className?: string }) {
  const id = useId();
  const { color, shade } = AGENTS[agent];
  return (
    <svg viewBox="8 -2 86 88" aria-hidden className={`block w-full overflow-visible ${className}`}>
      <defs>
        <radialGradient id={`${id}l`} cx=".36" cy=".2" r=".95">
          <stop offset="0" stopColor="#fff" stopOpacity=".75" />
          <stop offset=".34" stopColor="#fff" stopOpacity=".12" />
          <stop offset=".62" stopColor={shade} stopOpacity="0" />
          <stop offset="1" stopColor={shade} stopOpacity=".62" />
        </radialGradient>
        <clipPath id={`${id}b`}>
          <path d={BODY} />
        </clipPath>
      </defs>
      <Behind agent={agent} />
      <path fill={color} d={BODY} />
      {agent === 0 ? <path clipPath={`url(#${id}b)`} d="M10 78C30 62 66 72 86 48V90H10z" fill="#4f3fd9" /> : null}
      <path fill={`url(#${id}l)`} d={BODY} />
      <ellipse cx="36.5" cy="30" rx="7.5" ry="2.9" fill="#fff" opacity=".85" transform="rotate(-32 36.5 30)" />
      <Outfit agent={agent} />
      <g className="eye" style={{ animationDelay: `-${agent * 1.7}s` }} fill="#0b0f18">
        <rect x="39.2" y="37.3" width="7" height="17" rx="3.5" />
        <rect x="62.2" y="36.3" width="7.4" height="19" rx="3.7" />
      </g>
    </svg>
  );
}

/** A row of agents looking over the edge of the block below it. */
export function Peeking({ agents, className = "" }: { agents: readonly AgentIndex[]; className?: string }) {
  return (
    <div aria-hidden className={`peeking relative -mb-[7px] flex justify-center gap-2 desk:-mb-[15px] desk:gap-[22px] ${className}`}>
      {agents.map((agent) => (
        <span key={agent} className="block w-[52px] desk:w-[104px]">
          <span className="bob block" style={{ animationDelay: `-${agent * 0.7}s` }}>
            <Character agent={agent} />
          </span>
        </span>
      ))}
    </div>
  );
}
