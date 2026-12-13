import {
  ArrowUpRight,
  ChevronDown,
  Braces,
  Globe,
  Mail,
  MessageCircle,
  MessageSquare,
  PanelBottom,
  Phone,
  Radio,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

import { ServiceIcon, type LogoName } from "@/components/brand-icon";
import { McpClients } from "@/components/mcp-clients";
import { ConnectionDesk } from "@/components/connection-desk";
import { Reveal } from "@/components/ui";
import { connections, links, surfaces } from "@/content";

const SURFACE_MARK: Record<(typeof surfaces)[number], { icon: LucideIcon } | { brand: LogoName }> = {
  "Web chat": { icon: MessageSquare },
  "Website widget": { icon: PanelBottom },
  "Hosted page": { icon: Globe },
  "HTTP API": { icon: Braces },
  WebSocket: { icon: Radio },
  Slack: { brand: "slack" },
  Mattermost: { brand: "mattermost" },
  Telegram: { brand: "telegram" },
  "Microsoft Teams": { brand: "teams" },
  WhatsApp: { icon: MessageCircle },
  "Google Chat": { icon: MessageSquare },
  Discord: { icon: MessageSquare },
  Matrix: { icon: MessageSquare },
  SMS: { icon: Smartphone },
  Email: { icon: Mail },
  iMessage: { icon: MessageCircle },
  "Phone calls": { icon: Phone },
};

function SurfaceMark({ surface }: { surface: (typeof surfaces)[number] }) {
  const mark = SURFACE_MARK[surface];
  if ("brand" in mark) return <ServiceIcon name={mark.brand} className="size-4" />;
  const Icon = mark.icon;
  return <Icon className="size-4 text-ink-soft" strokeWidth={1.9} />;
}

export function Integrations() {
  return (
    <section id="integrations" className="bg-paper px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="connect-scene">
          <Reveal className="connect-copy">
            <p className="crew-kicker">Integrations</p>
            <h2>
              Connect the tools <span>your team uses.</span>
            </h2>
            <p>
              Find a contract in Drive, check a payment in Stripe or draft a reply in Gmail. Pick a key to see
              what you can ask an agent to do.
            </p>
            <a href={links.mcp} target="_blank" rel="noreferrer">
              How connections work <ArrowUpRight size={17} aria-hidden />
            </a>
          </Reveal>
          <Reveal>
            <ConnectionDesk />
          </Reveal>
        </div>
        <details className="comparison-fold connect-details">
          <summary>
            Connected apps and 4,700+ MCP servers in the gallery <ChevronDown size={18} aria-hidden />
          </summary>
          <div className="grid gap-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
            {connections.map((item) => (
              <article key={item.title}>
                <div className="flex flex-wrap gap-3">
                  {item.brands.map((brand) => (
                    <ServiceIcon key={brand} name={brand} className="size-5" />
                  ))}
                </div>
                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-pretty leading-relaxed text-muted">{item.body}</p>
              </article>
            ))}
          </div>
          <p className="pb-5 text-sm text-muted">
            Publishers provide the listing details. Review and configure each connection before use.
          </p>
        </details>

        <Reveal delay={0.05} className="mt-5">
          <div className="rounded-[22px] bg-card p-6 ring-1 ring-line md:p-7">
            <div className="flex flex-col gap-1.5 md:flex-row md:items-baseline md:justify-between">
              <h3 className="font-display text-[20px] font-medium tracking-[-0.02em]">
                One agent, wherever your team works
              </h3>
              <p className="text-[15px] text-muted">
                Keep the same agent, rules and history across channels.
              </p>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {surfaces.map((surface) => (
                <li
                  key={surface}
                  className="flex items-center gap-2 rounded-full bg-paper py-2 pl-3 pr-4 text-[13.5px] font-medium text-ink-soft ring-1 ring-line"
                >
                  <SurfaceMark surface={surface} />
                  {surface}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.05} className="mt-5">
          <div className="connect-mcp relative grid gap-8 overflow-hidden rounded-[36px] p-6 text-white md:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12">
            <div className="min-w-0">
              <p className="crew-kicker text-blob">AgenticOS is an MCP server too</p>
              <h3 className="display-tight mt-4 text-balance text-[clamp(1.6rem,2.6vw,2.3rem)] font-medium">
                Work in AgenticOS from Claude Code, Codex or Cursor
              </h3>
              <p className="mt-4 text-pretty text-[15.5px] leading-relaxed text-white/70">
                Add it with one command. Your coding assistant can run agents, read their runs and costs, and
                fill knowledge bases, within what you allowed.
              </p>
            </div>
            <div className="min-w-0">
              <McpClients />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
