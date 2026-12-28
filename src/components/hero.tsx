"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  ChevronDown,
  Search,
  SquarePen,
  ChevronRight,
  PanelLeft,
} from "lucide-react";
import {
  AgentStage,
  agents as examples,
  type Agent as Team,
} from "@/components/agent-stage";
import { Mark, ServiceIcon, providerGlyph } from "@/components/brand-icon";
import { ChatDocument } from "./chat-document";
import { NightShift } from "./night-shift";
import { GithubStars } from "@/components/github-stars";
import { AAIF_AWARD_SOURCE } from "@/components/recognition";
import { heroModels } from "@/content";
import { asset } from "@/lib/site";
import "./launch.css";

function ExampleChat({
  selected,
  setSelected,
}: {
  selected: Team;
  setSelected: (item: Team) => void;
}) {
  const [spin, setSpin] = useState(0);
  const next =
    examples[(examples.indexOf(selected) + 1) % examples.length] ?? examples[0];
  return (
    <div className="launch-demo">
      <button
        className="launch-mascot"
        type="button"
        aria-label={"Show the next example, " + next.team}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setSpin((n) => n + 1);
        }}
        onClick={() => {
          setSpin((n) => n + 1);
          setSelected(next);
        }}
      >
        <img
          src={asset("/crew/" + selected.character + ".webp")}
          alt=""
          width="900"
          height="900"
        />
        {selected.character === "atlas" && (
          <span
            key={spin}
            style={{
              backgroundImage: "url(" + asset("/images/blobby-turn.webp") + ")",
            }}
          />
        )}
      </button>
      <div
        className="launch-window"
        role="group"
        aria-label="Example conversation"
      >
        <div className="launch-toolbar">
          <span className="launch-dots" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span>agenticos.your-company.com</span>
        </div>
        <div className="launch-workspace">
          <aside className="launch-inbox">
            <div className="launch-inbox-heading" aria-hidden="true">
              <PanelLeft size={16} /> Chats <Search size={16} />
              <SquarePen size={16} />
            </div>
            <div className="launch-inbox-label">Agents</div>
            <div
              role="group"
              aria-label="Choose a team example"
              className="launch-teams"
            >
              {examples.map((item) => (
                <button
                  key={item.team}
                  aria-label={"Show " + item.team + " example"}
                  type="button"
                  aria-pressed={selected === item}
                  onClick={() => setSelected(item)}
                >
                  <img
                    src={asset("/images/" + item.avatar + ".webp")}
                    alt=""
                    width="26"
                    height="26"
                    aria-hidden
                  />
                  {item.team}
                </button>
              ))}
            </div>

            <div className="launch-project-list" aria-hidden="true">
              <div className="launch-inbox-label">Projects</div>
              {["Supplier contracts", "Aster renewal", "Q1 launch"].map(
                (project) => (
                  <span key={project}>
                    <ChevronRight size={14} />
                    {project}
                  </span>
                ),
              )}
            </div>
          </aside>
          <div className="launch-room" aria-live="polite" aria-atomic="true">
            <div className="launch-thread" key={selected.team}>
              <div className="launch-question">{selected.question}</div>
              <div className="launch-agent">
                <img
                  src={asset("/images/" + selected.avatar + ".webp")}
                  alt=""
                  width="36"
                  height="36"
                />
                {selected.agent}
              </div>
              <p className="launch-answer">{selected.answer}</p>
              <p className="launch-detail">{selected.detail}</p>
              <ChatDocument agent={selected} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ModelList() {
  return (
    <ul className="flex items-center gap-10">
      {heroModels.map((model) => (
        <li
          key={model.name}
          className="flex shrink-0 items-center gap-2 font-display text-[15px] font-medium"
        >
          <Mark
            glyph={providerGlyph(model.provider)}
            mono
            className="size-[18px]"
          />
          {model.name}
        </li>
      ))}
    </ul>
  );
}

export function Hero() {
  const [selected, setSelected] = useState<Team>(examples[0]);
  return (
    <>
      <AgentStage selected={selected} choose={setSelected} />
      <section id="in-action" className="crew-action">
        <div className="crew-chat">
          <div className="crew-question">
            <div key={selected.team} className="crew-story">
              <strong className="crew-kicker">{selected.agent}</strong>
              <h2>
                {selected.headline[0]} <br />
                <span>{selected.headline[1]}</span>
              </h2>
              <p>{selected.story}</p>
            </div>
            <a href="#after-hours">Follow the overnight run <ChevronDown size={17} aria-hidden /></a>
          </div>
          <div className="launch-stage">
            <ExampleChat selected={selected} setSelected={setSelected} />
          </div>
        </div>
        <div className="launch-foot">
          <a href={asset("/subscriptions/")}>
            Use the models and subscriptions you already have
            <ChevronDown size={16} aria-hidden />
          </a>
          <div className="launch-models" aria-hidden>
            <div className="launch-track">
              <ModelList />
              <ModelList />
            </div>
          </div>
        </div>
      </section>
      <RecognitionStrip />
      <NightShift key={selected.team} agent={selected} />
    </>
  );
}

function RecognitionStrip() {
  return (
    <div className="launch-recognition">
      <a href={AAIF_AWARD_SOURCE} target="_blank" rel="noreferrer">
        <Award size={18} aria-hidden />
        Vstorm · AAIF Innovation Award 2026{" "}
        <ArrowUpRight size={15} aria-hidden />
      </a>
      <a
        href="https://www.ycombinator.com/rfs"
        target="_blank"
        rel="noreferrer"
      >
        <ServiceIcon name="ycombinator" className="size-4 rounded-[3px]" />
        Multiplayer AI · YC Fall 2026 RFS <ArrowUpRight size={15} aria-hidden />
      </a>
      <GithubStars tone="dark" />
    </div>
  );
}
