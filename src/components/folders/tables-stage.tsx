"use client";

import { FileText, NotepadText } from "lucide-react";

import { ServiceIcon } from "@/components/brand-icon";
import { FolderLayout, ScreenBar } from "@/components/folders/folder-parts";
import type { StageProps } from "@/components/folders/folder-stack";
import { Blob } from "@/components/shared/character";
import { useAutoplay } from "@/lib/use-autoplay";

type Source = "gmail" | "slack" | "form" | "pdf";
type Priority = "Urgent" | "Normal" | "Low";

const PRIORITIES: readonly Priority[] = ["Urgent", "Normal", "Low"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const;
const VIEWS = ["Table", "Board", "Calendar"] as const;
type View = (typeof VIEWS)[number];

const TAG: Record<Priority, string> = { Urgent: "bg-[#c2337a] text-white", Normal: "bg-sky", Low: "bg-key" };

const SOURCES: readonly { id: Source; label: string }[] = [
  { id: "gmail", label: "Email" },
  { id: "slack", label: "Slack" },
  { id: "form", label: "Forms" },
  { id: "pdf", label: "PDFs" },
];

/** `day` indexes `DAYS`, `slot` is the place within that day. Two records per priority, in this order. */
const RECORDS: readonly { name: string; about: string; priority: Priority; source: Source; color: string; day: number; slot: number }[] = [
  { name: "Maya Lind", about: "Can’t sign in", priority: "Urgent", source: "gmail", color: "#ff9fc6", day: 0, slot: 0 },
  { name: "Tom Birk", about: "Got the wrong size", priority: "Urgent", source: "slack", color: "#ffc24b", day: 0, slot: 1 },
  { name: "Ines Roy", about: "Copy of an invoice", priority: "Normal", source: "pdf", color: "#bbd1ff", day: 1, slot: 0 },
  { name: "Leo Hart", about: "New delivery date", priority: "Normal", source: "form", color: "#5fe0b4", day: 2, slot: 0 },
  { name: "Aya Mori", about: "Loves the lamp", priority: "Low", source: "gmail", color: "#ffa767", day: 4, slot: 0 },
  { name: "Sam Okoro", about: "Gift wrapping", priority: "Low", source: "form", color: "#d9c8ff", day: 3, slot: 0 },
];

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Where a record sits in each view, in percent of the sheet. The same card moves between the three. */
function place(view: View, index: number, day: number, slot: number): Box {
  switch (view) {
    case "Table":
      return { left: 0, top: index * (100 / 6), width: 100, height: 100 / 6 };
    case "Board":
      return { left: Math.floor(index / 2) * (100 / 3), top: 11 + (index % 2) * 44, width: 100 / 3, height: 42 };
    case "Calendar":
      return { left: day * 20, top: 11 + slot * 44, width: 20, height: 42 };
  }
}

function SourceIcon({ source }: { source: Source }) {
  if (source === "form") return <NotepadText aria-hidden className="size-[17px] text-iris" />;
  if (source === "pdf") return <FileText aria-hidden className="size-[17px] text-[#c2337a]" />;
  return <ServiceIcon name={source} className="size-[17px]" />;
}

function Columns({ view }: { view: View }) {
  const labels: readonly string[] = view === "Board" ? PRIORITIES : view === "Calendar" ? DAYS : [];
  return (
    <div key={view} aria-hidden className="enter absolute inset-0 flex">
      {labels.map((label) => (
        <div key={label} className="flex-1 px-[3px]">
          <div className="h-full rounded-2xl bg-tile px-2 pt-[2.5%] text-[13px] font-semibold text-muted desk:px-3.5 desk:text-[15px]">{label}</div>
        </div>
      ))}
    </div>
  );
}

export function TablesStage({ running }: StageProps) {
  const [current, choose] = useAutoplay({ count: VIEWS.length, every: 3800, running });
  const view = VIEWS[current] ?? "Table";
  const lines = view === "Table";

  return (
    <FolderLayout
      title="Loose messages in. One clean table out."
      body="Agents read what comes in and keep it in a table your team can sort, change and share. See the same records any way you like."
      controls={
        <div className="flex flex-wrap gap-1.5 desk:gap-2">
          {SOURCES.map((source) => (
            <span key={source.id} className="flex min-h-9 items-center gap-2 rounded-xl bg-white/80 px-2.5 text-[14px] font-medium desk:min-h-12 desk:rounded-2xl desk:px-4 desk:text-[16px]">
              <SourceIcon source={source.id} />
              {source.label}
            </span>
          ))}
        </div>
      }
    >
      <ScreenBar title="Requests">
        <div role="group" aria-label="View" className="flex rounded-[14px] bg-key p-[3px]">
          {VIEWS.map((label, index) => (
            <button key={label} type="button" aria-pressed={index === current} onClick={() => choose(index)} className="min-h-10 rounded-[11px] px-2.5 text-[14px] font-semibold transition-colors aria-pressed:bg-white aria-pressed:shadow-[0_1px_3px_rgb(12_14_20/0.18)] desk:px-4 desk:text-[15px]">
              {label}
            </button>
          ))}
        </div>
      </ScreenBar>
      <div className="min-h-0 flex-1 p-2 desk:p-5">
        <div className="relative size-full">
          <Columns view={view} />
          {RECORDS.map((record, index) => {
            const box = place(view, index, record.day, record.slot);
            return (
              <div
                key={record.name}
                className="@container absolute p-[3px] transition-all duration-700 ease-[cubic-bezier(0.3,1.15,0.4,1)] desk:p-1"
                style={{ left: `${box.left}%`, top: `${box.top}%`, width: `${box.width}%`, height: `${box.height}%`, transitionDelay: `${index * 35}ms` }}
              >
                <div
                  className={`flex size-full min-w-0 overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgb(12_14_20/0.08),0_8px_16px_-12px_rgb(12_14_20/0.35)] ${
                    lines ? "items-center gap-2.5 px-2.5 desk:gap-4 desk:px-4" : "flex-col items-start gap-1 p-2 @[130px]:p-3"
                  }`}
                >
                  <Blob color={record.color} size={lines ? 28 : 24} delay={index} />
                  <b className={`text-[14px] leading-tight @[150px]:text-[15.5px] ${lines ? "w-[78px] flex-none @[480px]:w-[110px]" : ""}`}>
                    {lines ? record.name : <>{record.name.split(" ")[0]}</>}
                  </b>
                  <span className={`min-w-0 text-[13.5px] leading-tight text-body @[480px]:text-[15.5px] ${lines ? "flex-1 truncate" : "hidden @[84px]:block"}`}>{record.about}</span>
                  {lines ? (
                    <>
                      <span className="hidden @[420px]:block">
                        <SourceIcon source={record.source} />
                      </span>
                      <span className={`flex-none rounded-[9px] px-2.5 py-1 text-[13px] font-semibold ${TAG[record.priority]}`}>{record.priority}</span>
                    </>
                  ) : (
                    <span className="mt-auto">
                      <SourceIcon source={record.source} />
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </FolderLayout>
  );
}
