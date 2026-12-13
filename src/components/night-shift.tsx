"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";

import type { Agent } from "./agent-stage";
import { stories } from "./team-stories";

const timeline = [
  { time: "18:00", scene: "lid", angle: -66 },
  { time: "22:00", scene: "desks", angle: -15 },
  { time: "07:00", scene: "morning", angle: 62 },
] as const;

export function NightShift({ agent }: { agent: Agent }) {
  const story = stories[agent.team];
  const [selected, select] = useState<(typeof timeline)[number]>(timeline[0]);
  const [playing, setPlaying] = useState(true);
  const [manual, setManual] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();
  const running = playing && visible && !reduce;
  const surface = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!surface.current || reduce) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible((entry?.intersectionRatio ?? 0) >= 0.3);
      },
      { threshold: 0.3 },
    );
    observer.observe(surface.current);
    return () => observer.disconnect();
  }, [reduce]);

  useEffect(() => {
    if (!running || manual) return;
    const timeout = window.setTimeout(() => {
      const next = timeline[timeline.indexOf(selected) + 1];
      if (next) select(next);
      else setPlaying(false);
    }, 5600);
    return () => window.clearTimeout(timeout);
  }, [running, selected, manual]);

  const [title, text] =
    selected.scene === "lid"
      ? ["You finish for the day.", story.routine]
      : selected.scene === "desks"
        ? story.check
        : story.handoff;
  const media = asset("/crew/" + selected.scene);
  return (
    <section id="after-hours" aria-label="Overnight routine" data-scene={selected.scene}>
      <div className="shift" ref={surface}>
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
          <div className="shift-clock">
            <div className="shift-sun" style={{ rotate: selected.angle + "deg" }} />
          </div>
          <div className="shift-mask" key={selected.time}>
            <img width="640" height="640" src={media + ".jpg"} loading="lazy" alt="" />
            {running && (
              <video
                src={media + ".mp4"}
                poster={media + ".jpg"}
                autoPlay
                muted
                playsInline
                onEnded={() => {
                  if (manual) setPlaying(false);
                }}
              />
            )}
          </div>
        </div>
        <div className="shift-copy">
          <strong className="crew-kicker">{agent.agent} · Overnight routine</strong>
          <h2>
            Your team clocks out. <span>AgenticOS keeps working.</span>
          </h2>
          <div role="group" aria-label="Overnight timeline" className="shift-hours">
            {timeline.map((item) => (
              <button
                type="button"
                key={item.time}
                aria-pressed={selected === item}
                onClick={() => {
                  setManual(true);
                  setPlaying(true);
                  select(item);
                }}
              >
                {item.time}
              </button>
            ))}
            {!reduce && (
              <button
                type="button"
                className="shift-player"
                aria-label={playing ? "Pause timeline" : "Play timeline"}
                onClick={() => {
                  if (!playing && selected === timeline[2]) select(timeline[0]);
                  setManual(false);
                  setPlaying(!playing);
                }}
              >
                {playing ? (
                  <Pause size={17} fill="currentColor" aria-hidden />
                ) : (
                  <Play size={17} fill="currentColor" aria-hidden />
                )}
              </button>
            )}
          </div>
          <div aria-live={running && !manual ? "off" : "polite"}>
            <div className="shift-result" key={selected.time}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
