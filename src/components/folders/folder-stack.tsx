"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";

import { AppsStage } from "@/components/folders/apps-stage";
import type { FolderId } from "@/components/folders/folders-data";
import { RoutinesStage } from "@/components/folders/routines-stage";
import { TablesStage } from "@/components/folders/tables-stage";
import { VisualsStage } from "@/components/folders/visuals-stage";
import { WorkflowsStage } from "@/components/folders/workflows-stage";
import { AGENTS, Character, type AgentIndex } from "@/components/shared/character";

/** `running` is true for the folder on top of the pile while it is on screen; only that one moves. */
export interface StageProps {
  running: boolean;
}

const FOLDERS: readonly { id: FolderId; label: string; agent: AgentIndex; Stage: ComponentType<StageProps> }[] = [
  { id: "apps", label: "Apps", agent: 0, Stage: AppsStage },
  { id: "tables", label: "Tables", agent: 1, Stage: TablesStage },
  { id: "workflows", label: "Workflows", agent: 2, Stage: WorkflowsStage },
  { id: "visuals", label: "Visuals", agent: 3, Stage: VisualsStage },
  { id: "routines", label: "Routines", agent: 4, Stage: RoutinesStage },
];

/** Which folder is on top, or -1 while the pile is off screen. */
function useTopFolder(pile: React.RefObject<HTMLDivElement | null>): number {
  const [top, setTop] = useState(-1);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const element = pile.current;
      const folder = element?.querySelector<HTMLElement>("[data-folder]");
      if (!element || !folder) return;
      const bounds = element.getBoundingClientRect();
      const visible = bounds.top < window.innerHeight * 0.7 && bounds.bottom > window.innerHeight * 0.25;
      const pinnedAt = Number.parseFloat(getComputedStyle(folder).top);
      const passed = Math.round((pinnedAt - bounds.top) / folder.offsetHeight);
      setTop(visible ? Math.max(0, Math.min(FOLDERS.length - 1, passed)) : -1);
    };
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pile]);

  return top;
}

export function FolderStack() {
  const pile = useRef<HTMLDivElement>(null);
  const top = useTopFolder(pile);

  return (
    <div ref={pile} className="folders">
      {FOLDERS.map((folder, index) => (
        <span key={folder.id} id={folder.id} aria-hidden className="folder-anchor" style={{ "--i": index }} />
      ))}
      {FOLDERS.map(({ id, label, agent, Stage }, index) => (
        <section key={id} data-folder="" data-top={index === top} aria-label={label} className="folder" style={{ "--i": index, "--folder": AGENTS[agent].color }}>
          <a href={`#${id}`} className="folder-tab">
            <span aria-hidden className="folder-peek">
              <span>
                <Character agent={agent} />
              </span>
            </span>
            <span className="folder-label">{label}</span>
          </a>
          <div className="folder-body">
            <Stage running={index === top} />
          </div>
        </section>
      ))}
      <div aria-hidden className="folder-dwell" />
    </div>
  );
}
