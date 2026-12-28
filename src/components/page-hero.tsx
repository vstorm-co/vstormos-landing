import type { ReactNode } from "react";
import { ServiceIcon } from "@/components/brand-icon";
import { asset } from "@/lib/site";

type Scene =
  | "subagents"
  | "sandbox"
  | "works"
  | "atlas"
  | "browser_use"
  | "knowledge"
  | "studio"
  | "local"
  | "nova"
  | "server";

export function PageHero({
  scene,
  crumb,
  title,
  lead,
  actions,
  note,
}: {
  scene: Scene;
  crumb: ReactNode;
  title: ReactNode;
  lead: string;
  actions?: ReactNode;
  note?: ReactNode;
}) {
  return (
    <section id="top" className="inside-hero" data-art={scene}>
      <div>
        <div className="inside-copy">
          {typeof crumb === "string" ? <span className="crew-kicker">{crumb}</span> : crumb}
          <h1>{title}</h1>
          <p>{lead}</p>
          {actions && <div className="inside-links">{actions}</div>}
          {note && <div className="inside-note">{note}</div>}
        </div>
        <div className="inside-model" aria-hidden="true">
          <div className="inside-path" />
          <div className="inside-shadow" />
          <img
            alt=""
            width={1000}
            height={860}
            fetchPriority="high"
            src={asset("/crew/" + scene + ".webp")}
          />
          {scene === "atlas" &&
            (["claude", "openai", "kimi", "gemini"] as const).map((icon) => (
              <div className="inside-logo" key={icon}>
                <ServiceIcon name={icon} className="size-1/2" />
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
