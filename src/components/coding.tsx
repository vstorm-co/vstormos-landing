"use client";

import { ArrowLeftRight, Check } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useEffect, useRef, useState } from "react";

import { BlobAgent } from "@/components/blob";
import { BrandIcon, ServiceIcon } from "@/components/brand-icon";
import { CodingTask } from "@/components/together";
import { Reveal } from "@/components/ui";
import { asset } from "@/lib/site";
import { links } from "@/content";

const EASE = [0.22, 1, 0.36, 1] as const;
const TECH_LEAD = "#4f7cf7";

/** Steps a value from 0 to `last` once the card is on screen, then holds and starts again. */
function useLoop(last: number, stepMs: number) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (reduce) {
      setValue(last);
      return;
    }
    if (!visible) return;
    const timer = window.setTimeout(
      () => setValue((current) => (current >= last ? 0 : current + 1)),
      value === last ? stepMs * 3 : stepMs,
    );
    return () => window.clearTimeout(timer);
  }, [value, visible, reduce, last, stepMs]);
  return [ref, value] as const;
}

const DIFF = [
  { sign: "-", text: "message: z.string().max(200)," },
  { sign: "+", text: "message: z.string().max(5000)," },
  { sign: "+", text: 'it("sends a 1,000-character message", ...)' },
] as const;

function HandOff() {
  const [ref, step] = useLoop(4, 1400);
  return (
    <div ref={ref} className="w-full max-w-[460px] space-y-3">
      <div className="flex items-start gap-2.5 rounded-[14px] bg-white p-3.5 shadow-[0_18px_40px_-28px_rgba(43,37,71,0.6)] ring-1 ring-black/5">
        <ServiceIcon name="slack" className="mt-0.5 size-4 shrink-0" />
        <p className="text-[13px] leading-relaxed text-[#3f3f46]">
          <span className="font-semibold text-[#18181b]">Maya</span>{" "}
          <span className="text-[#a1a1aa]">in #web-team</span>
          <br />
          <span className="font-medium text-[#1264a3]">@Tech Lead</span> people say the contact form loses
          long messages. Can you fix it today?
        </p>
      </div>
      <div className="rounded-[14px] bg-white p-3.5 shadow-[0_18px_40px_-28px_rgba(43,37,71,0.6)] ring-1 ring-black/5">
        <p className="flex items-center gap-2 text-[12px] font-semibold text-[#18181b]">
          <BlobAgent color={TECH_LEAD} size={20} hop={false} /> Tech Lead{" "}
          <span className="font-normal text-[#a1a1aa]">· answering Maya</span>
        </p>
        <p className="mt-1.5 text-[13px] leading-relaxed text-[#3f3f46]">
          Found it: messages over 200 characters are refused. Claude Code is fixing it in our sandbox.
        </p>
      </div>
      <CodingTask
        progress={Math.min(step, 3)}
        harness="claude_code"
        title="Fix the contact form"
        steps={["Found the limit in forms/contact.ts", "Raised it and added a test", "Ran the test suite"]}
        result="Branch fix/contact-form · 2 files · 148 tests passed"
      />
      <motion.div
        initial={false}
        animate={{ opacity: step >= 4 ? 1 : 0, y: step >= 4 ? 0 : 8 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="overflow-hidden rounded-[12px] bg-[#0f1115] font-mono text-[11.5px] leading-[1.7] ring-1 ring-black/10"
      >
        {DIFF.map((line) => (
          <p
            key={line.text}
            className={`break-words px-3 ${line.sign === "+" ? "bg-[#12261b] text-[#86efac]" : "bg-[#2a1416] text-[#fca5a5]"}`}
          >
            {line.sign} {line.text}
          </p>
        ))}
      </motion.div>
    </div>
  );
}

const LOCAL_AGENTS = [
  { name: "Claude Code", brand: "claude_code", status: "signed in" },
  { name: "Codex", brand: "codex", status: "signed in" },
  { name: "OpenCode", status: "Set up" },
  { name: "Cursor", brand: "cursor", status: "Set up" },
  { name: "Gemini (Antigravity)", status: "Set up" },
] as const;

/** Desktop settings: the coding agents on this computer, each with its own sign-in. */
function LocalAgents() {
  return (
    <div className="w-full max-w-[340px] overflow-hidden rounded-[14px] bg-white shadow-[0_18px_40px_-28px_rgba(43,37,71,0.6)] ring-1 ring-black/5">
      <p className="border-b border-[#f0f0f2] px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#a1a1aa]">
        Coding agents on this computer
      </p>
      {LOCAL_AGENTS.map((agent) => {
        const ready = agent.status === "signed in";
        return (
          <div key={agent.name} className="flex items-center gap-2.5 px-3.5 py-2.5 text-[12.5px]">
            {"brand" in agent ? (
              <BrandIcon name={agent.brand} className="size-4" />
            ) : (
              <span className="inline-flex size-4 items-center justify-center rounded-[4px] bg-[#f4f4f5] text-[9px] font-semibold text-[#52525b]">
                {agent.name[0]}
              </span>
            )}
            <span className="font-medium text-[#18181b]">{agent.name}</span>
            <span
              className={`ml-auto inline-flex items-center gap-1 text-[11px] ${ready ? "text-[#16794c]" : "font-medium text-[#5b5bd6]"}`}
            >
              {ready ? <Check className="size-3.5" /> : null}
              {agent.status}
            </span>
          </div>
        );
      })}
      <p className="border-t border-[#f0f0f2] px-3.5 py-2.5 text-[11px] text-[#a1a1aa]">
        Works in a folder you approve
      </p>
    </div>
  );
}

function A2A() {
  return (
    <div className="flex w-full max-w-[360px] items-stretch justify-between gap-3">
      {[
        {
          org: "Northwind Labs",
          agent: "Treasury Assistant",
          color: "#1fb58f",
        },
        { org: "Partner bank", agent: "FX Desk", color: "#7fb4f0" },
      ].map((side, index) => (
        <div key={side.org} className="contents">
          {index === 1 ? (
            <div className="flex flex-col items-center justify-center gap-1 text-[10.5px] font-medium text-[#5b5bd6]">
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowLeftRight className="size-5" />
              </motion.span>
              A2A
            </div>
          ) : null}
          <div className="flex-1 rounded-[14px] bg-white p-3 text-center shadow-[0_18px_40px_-28px_rgba(43,37,71,0.6)] ring-1 ring-black/5">
            <p className="min-h-[30px] text-[10.5px] uppercase leading-tight tracking-[0.06em] text-[#a1a1aa]">
              {side.org}
            </p>
            <span className="mx-auto mt-2 block w-fit">
              <BlobAgent color={side.color} size={34} delay={index * 0.7} />
            </span>
            <p className="mt-1 text-[12.5px] font-semibold text-[#18181b]">{side.agent}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function FromClaudeCode() {
  return (
    <div className="w-full max-w-[360px] overflow-hidden rounded-[14px] bg-[#0f1115] font-mono text-[11.5px] leading-[1.75] text-[#d4d4d8] shadow-[0_18px_40px_-28px_rgba(0,0,0,0.7)] ring-1 ring-black/10">
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2 text-[11px] text-[#a1a1aa]">
        <BrandIcon name="claude_code" className="size-3.5" /> Claude Code
      </div>
      <div className="px-3 py-2.5">
        <p className="text-[#a1a1aa]">{">"} Build a support agent on our help-centre docs</p>
        <p>
          <span className="text-[#c4b5fd]">agenticos</span>.create_agent{" "}
          <span className="text-[#86efac]">✓</span>
        </p>
        <p>
          <span className="text-[#c4b5fd]">agenticos</span>.attach_knowledge{" "}
          <span className="text-[#86efac]">✓</span>
        </p>
        <p className="text-[#fde68a]">Draft “Support Desk” waits for your approval</p>
      </div>
    </div>
  );
}

const scenes = [
  {
    label: "In a thread",
    title: "From a Slack request to a code review",
    body: "The Tech Lead agent hands a bug report to Claude Code in its sandbox. The team gets the proposed change back in the same thread.",
    Visual: HandOff,
    art: "sandbox",
  },
  {
    label: "On your computer",
    title: "Work in a folder you choose",
    body: "Run Claude Code, Codex or another supported coding agent from the desktop app. Each uses its own sign-in and plan.",
    Visual: LocalAgents,
    art: "local",
  },
  {
    label: "With a partner",
    title: "Ask a partner’s agent",
    body: "Your treasury agent can request an exchange rate from a bank’s agent through the open Agent2Agent protocol.",
    Visual: A2A,
    art: "subagents",
  },
  {
    label: "In Claude Code",
    title: "Build an agent from your terminal",
    body: "Use the AgenticOS MCP server to create a support agent, check its runs and review costs without leaving your coding tool.",
    Visual: FromClaudeCode,
    art: "channel_tools",
  },
] as const;

export function Coding() {
  const [selected, setSelected] = useState(0);
  const { title, body, Visual, art } = scenes[selected] ?? scenes[0];
  return (
    <section id="coding" aria-labelledby="coding-heading" className="studio-panel">
      <Reveal className="code-studio mx-auto max-w-[1240px]">
        <div>
          <p className="crew-kicker">Coding agents</p>
          <h2 id="coding-heading">
            Claude Code and Codex, <span>on your team.</span>
          </h2>
          <div className="code-picks" role="group" aria-label="Coding examples">
            {scenes.map(({ label }, i) => (
              <button type="button" key={label} onClick={() => setSelected(i)} aria-pressed={i === selected}>
                {label}
              </button>
            ))}
          </div>
          <div className="code-summary" aria-live="polite">
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
          <a className="more-link" href={links.codingAgent}>
            Read about the coding agent
          </a>
        </div>
        <div className="code-lens">
          <img alt="" loading="lazy" src={asset(`/crew/${art}.webp`)} width="972" height="836" />
          <Visual />
        </div>
      </Reveal>
    </section>
  );
}
