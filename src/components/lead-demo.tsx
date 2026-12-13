"use client";

import { useRef, useLayoutEffect, useState, type FormEvent } from "react";
import { ArrowDown, ArrowUp, Plus, RotateCcw } from "lucide-react";
import { asset } from "@/lib/site";

const stages = ["New", "Contacted", "Qualified", "Won", "Lost"] as const;
type Stage = (typeof stages)[number];
const views = ["Table", "Board", "List"] as const;
type View = (typeof views)[number];
type Owner = "MC" | "JR" | "TB" | "You";
type Lead = {
  company: string;
  stage: Stage;
  owner: Owner;
  value: number;
  by: "Sales Researcher" | "Tom" | "Jakub" | "You";
};

const seed: readonly Lead[] = [
  {
    company: "Baltic Logistics",
    stage: "Contacted",
    owner: "MC",
    value: 24000,
    by: "Sales Researcher",
  },
  {
    company: "Aurora Packaging",
    stage: "Qualified",
    owner: "JR",
    value: 41500,
    by: "Sales Researcher",
  },
  {
    company: "Nordic Steel",
    stage: "Won",
    owner: "TB",
    value: 68900,
    by: "Tom",
  },
  {
    company: "Kestrel Foods",
    stage: "Lost",
    owner: "MC",
    value: 9800,
    by: "Sales Researcher",
  },
  {
    company: "Helios Energy",
    stage: "New",
    owner: "JR",
    value: 15200,
    by: "Jakub",
  },
];
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

function StageSelect({
  lead,
  onChange,
}: {
  lead: Lead;
  onChange: (stage: Stage) => void;
}) {
  return (
    <select
      aria-label={"Stage for " + lead.company}
      className="lead-stage"
      data-stage={lead.stage}
      value={lead.stage}
      onChange={(event) => {
        const stage = stages.find((s) => s === event.target.value);
        if (stage) onChange(stage);
      }}
    >
      {stages.map((s) => (
        <option key={s}>{s}</option>
      ))}
    </select>
  );
}

function NewLead({
  onAdd,
  onCancel,
  existing,
}: {
  onAdd: (row: Lead) => void;
  onCancel: () => void;
  existing: readonly Lead[];
}) {
  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const field = form.querySelector("input");
    if (!field) return;
    const company = field.value.trim();
    const duplicate = existing.some(
      (r) => r.company.toLowerCase() === company.toLowerCase(),
    );
    if (!company || duplicate) {
      field.setCustomValidity(
        duplicate ? "Choose another company name." : "Enter a company name.",
      );
      field.reportValidity();
      return;
    }
    const value = Number(new FormData(form).get("value"));
    onAdd({ company, value, owner: "You", by: "You", stage: "New" });
  }
  return (
    <form
      className="lead-create"
      onSubmit={add}
      onKeyDown={(e) => {
        if (e.key === "Escape") onCancel();
      }}
    >
      <label>
        Company
        <input
          required
          autoFocus
          maxLength={24}
          placeholder="Company name"
          onInput={(e) => e.currentTarget.setCustomValidity("")}
        />
      </label>
      <label>
        Value (€)
        <input
          required
          type="number"
          step={1}
          min={0}
          max={9999999}
          name="value"
          defaultValue={18000}
        />
      </label>
      <button type="submit">Add lead</button>
      <button type="button" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
}

/** All three views share one local example. No requests, persistence or real sales data. */
export function LeadDemo() {
  const [leads, setLeads] = useState(seed);
  const [view, setView] = useState<View>("Table");
  const [descending, setDescending] = useState<boolean | null>(null);
  const [adding, setAdding] = useState(false);
  const [status, setStatus] = useState("");
  const [recent, setRecent] = useState<Stage | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const body = viewport.current;
    if (!body || view !== "Board") return;
    const column =
      recent &&
      body.querySelector<HTMLElement>('[aria-label="' + recent + '"]');
    body.scrollLeft = column
      ? column.offsetLeft - (body.clientWidth - column.clientWidth) / 2
      : 0;
  }, [view, recent, leads]);
  const rows =
    descending === null
      ? leads
      : [...leads].sort((a, b) => (a.value - b.value) * (descending ? -1 : 1));
  const select = (row: Lead) => (
    <StageSelect
      lead={row}
      onChange={(stage) => {
        setLeads(
          leads.map((lead) =>
            lead === row ? { ...row, stage, by: "You" } : lead,
          ),
        );
        setRecent(stage);
        setStatus(row.company + " moved to " + stage + ".");
      }}
    />
  );
  return (
    <div className="lead-demo">
      <div className="lead-nav">
        <strong>Leads</strong>
        <div role="group" aria-label="Leads view">
          {views.map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
            >
              {v}
            </button>
          ))}
        </div>
        <span>{leads.length} records</span>
      </div>
      <div ref={viewport} className="lead-body relative" key={view}>
        {view === "Table" ? (
          <table aria-label="Sales leads">
            <thead>
              <tr>
                <th>Company</th>
                <th>Stage</th>
                <th>Owner</th>
                <th
                  aria-sort={
                    descending === null
                      ? "none"
                      : descending
                        ? "descending"
                        : "ascending"
                  }
                >
                  <button
                    type="button"
                    onClick={() => setDescending(!descending)}
                  >
                    Value{" "}
                    {descending ? (
                      <ArrowDown size={13} />
                    ) : (
                      <ArrowUp size={13} />
                    )}
                  </button>
                </th>
                <th>Updated by</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.company}>
                  <th scope="row">{row.company}</th>
                  <td>{select(row)}</td>
                  <td>
                    <span className="lead-owner" data-owner={row.owner}>
                      {row.owner}
                    </span>
                  </td>
                  <td>{money.format(row.value)}</td>
                  <td>
                    {row.by === "Sales Researcher" && (
                      <img
                        width={20}
                        height={20}
                        alt=""
                        src={asset("/images/peach.webp")}
                      />
                    )}
                    {row.by}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : view === "Board" ? (
          <div className="lead-board">
            {stages.map((stage) => {
              const column = rows.filter((row) => row.stage === stage);
              return (
                <section key={stage} aria-label={stage}>
                  <h4>
                    {stage} <small>{column.length}</small>
                  </h4>
                  {column.map((row) => (
                    <div key={row.company}>
                      <b>{row.company}</b>
                      <span>{money.format(row.value)}</span>
                      {select(row)}
                    </div>
                  ))}
                </section>
              );
            })}
          </div>
        ) : (
          <ul>
            {rows.map((row) => (
              <li key={row.company}>
                <span className="lead-owner" data-owner={row.owner}>
                  {row.owner}
                </span>
                <div>
                  <b>{row.company}</b>
                  <small>
                    {money.format(row.value)} · {row.by}
                  </small>
                </div>
                {select(row)}
              </li>
            ))}
          </ul>
        )}
      </div>
      {adding ? (
        <NewLead
          existing={leads}
          onCancel={() => setAdding(false)}
          onAdd={(row) => {
            setRecent("New");
            setLeads([row, ...leads]);
            setDescending(null);
            setAdding(false);
            setStatus(row.company + " added.");
          }}
        />
      ) : (
        <div className="lead-actions">
          <button type="button" onClick={() => setAdding(true)}>
            <Plus size={15} /> Add record
          </button>
          <button
            type="button"
            onClick={() => {
              setRecent(null);
              setLeads(seed);
              setDescending(null);
              setStatus("Original records restored.");
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      )}
      <p className="sr-only" role="status">
        {status}
      </p>
    </div>
  );
}
