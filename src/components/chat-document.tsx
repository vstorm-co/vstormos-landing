"use client";

import { ArrowUp, ArrowUpRight, Check, Copy, Download, FileText, X } from "lucide-react";
import { useRef, useState } from "react";
import type { Agent } from "./agent-stage";
import { stories } from "./team-stories";
import { asset } from "@/lib/site";

type View = "Source" | "Draft";

export function ChatDocument({ agent }: { agent: Agent }) {
  const story = stories[agent.team];
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const [view, setView] = useState<View>("Source");
  const [text, setText] = useState<string>(story.message);
  const [status, setStatus] = useState<"idle" | "copied" | "select">("idle");
  const draft = story.subject + "\n\n" + text;
  function show(next: View) {
    setStatus("idle");
    setView(next);
    if (!dialog.current?.open) dialog.current?.showModal();
  }
  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("copied");
    } catch {
      field.current?.select();
      setStatus("select");
    }
  }

  return (
    <>
      <button
        className="launch-record"
        type="button"
        aria-haspopup="dialog"
        aria-label={"Open source · " + agent.source}
        onClick={() => show("Source")}
      >
        <FileText size={22} strokeWidth={1.7} aria-hidden />
        <span>
          {agent.source}
          <small>{agent.record}</small>
        </span>
        <strong>{agent.value}</strong>
        <ArrowUpRight size={17} aria-hidden />
      </button>
      <button className="launch-composer" type="button" aria-haspopup="dialog" onClick={() => show("Draft")}>
        {story.prompt} <ArrowUp size={29} aria-hidden />
      </button>
      <dialog
        className="work-file"
        ref={dialog}
        aria-label={agent.agent + " · " + agent.source}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <div className="file-top">
            <img alt="" src={asset("/crew/" + agent.character + ".webp")} width={38} height={38} />
            <strong>{agent.agent}</strong>
            <button type="button" aria-label="Close document" onClick={() => dialog.current?.close()}>
              <X size={20} aria-hidden />
            </button>
          </div>
          <div className="file-switch" role="group" aria-label="Document view">
            {(["Source", "Draft"] as const).map((item) => (
              <button type="button" key={item} aria-pressed={view === item} onClick={() => show(item)}>
                {item}
              </button>
            ))}
          </div>
          {view === "Source" ? (
            <div className="file-page" key="source">
              <p>{agent.source}</p>
              <h3>{story.sourceTitle}</h3>
              <dl>
                {story.evidence.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <button className="file-primary" type="button" onClick={() => show("Draft")}>
                {story.prompt} <ArrowUpRight size={18} aria-hidden />
              </button>
            </div>
          ) : (
            <div className="file-page" key="draft">
              <p>Draft for review</p>
              <h3>{story.subject}</h3>
              <textarea
                aria-label="Edit draft"
                rows={6}
                value={text}
                onChange={(event) => {
                  setStatus("idle");
                  setText(event.target.value);
                }}
              />
              <div className="file-actions">
                <button type="button" className="file-primary" onClick={copyDraft} disabled={!text.trim()}>
                  {status === "copied" ? (
                    <>
                      <Check size={16} aria-hidden /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={16} aria-hidden /> Copy draft
                    </>
                  )}
                </button>
                <a
                  href={"data:text/plain;charset=utf-8," + encodeURIComponent(draft)}
                  download={"agenticos-" + agent.team.toLowerCase() + ".txt"}
                >
                  <Download size={16} aria-hidden /> Save .txt
                </a>
              </div>
              <small role="status">
                {status === "select"
                  ? "Text selected. Use your keyboard to copy it."
                  : "Only this preview changes. Nothing is sent."}
              </small>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
