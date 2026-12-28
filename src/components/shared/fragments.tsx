import { Check, FileText } from "lucide-react";
import type { ReactNode } from "react";

import { AGENTS, Blob, Character, type AgentIndex } from "@/components/shared/character";

/* Pieces of the product drawn with sample data. */

export function Initial({ name, color, size = 34 }: { name: string; color: string; size?: number }) {
  return (
    <span aria-hidden className="grid flex-none place-items-center rounded-full font-semibold" style={{ width: size, height: size, background: color, fontSize: size * 0.4 }}>
      {name.slice(0, 1)}
    </span>
  );
}

export function Mention({ agent, children }: { agent: AgentIndex; children: string }) {
  return (
    <b className="rounded-[7px] px-1.5 py-px" style={{ background: AGENTS[agent].color }}>
      @{children}
    </b>
  );
}

export function Message({ avatar, name, time, children }: { avatar: ReactNode; name: string; time: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      {avatar}
      <div className="min-w-0">
        <span className="flex items-baseline gap-2">
          <b className="text-[15px]">{name}</b>
          <span className="text-[13px] text-muted">{time}</span>
        </span>
        <div className="text-[16px] leading-[1.42]">{children}</div>
      </div>
    </div>
  );
}

const TEAM = { maya: "#f4d9c4", tom: "#d5e3d2", jo: "#dcd6ee" };

export function TeamChat() {
  return (
    <div className="panel -mb-1.5 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 shadow-[0_1px_0_rgb(12_14_20/0.08)]">
        <b className="text-[17px]">Autumn launch</b>
        <span className="flex items-center">
          {Object.entries(TEAM).map(([name, color]) => (
            <span key={name} className="-ml-2 rounded-full bg-white p-[2.5px]">
              <Initial name={name.toUpperCase()} color={color} size={32} />
            </span>
          ))}
          <span className="-ml-2 rounded-full bg-white p-[2.5px]">
            <Blob agent={0} size={32} />
          </span>
        </span>
      </div>
      <div className="grid gap-[17px] p-5">
        <Message avatar={<Initial name="Maya" color={TEAM.maya} />} name="Maya" time="9:12">
          <Mention agent={0}>Analyst</Mention> plan the launch from our brief.
        </Message>
        <Message avatar={<Blob agent={0} size={34} />} name="Analyst" time="9:14">
          November 4. Organic first, ads in week two. $60k.
        </Message>
        <Message avatar={<Initial name="Tom" color={TEAM.tom} />} name="Tom" time="9:15">
          We have $40k, not 60.
        </Message>
        <Message avatar={<Blob agent={0} size={34} />} name="Analyst" time="9:15">
          Updated: $28k organic, $12k ads.
        </Message>
        <div className="max-desk:hidden">
          <Message avatar={<Initial name="Jo" color={TEAM.jo} />} name="Jo" time="9:20">
            <Mention agent={2}>Developer</Mention> build the page from this plan.
          </Message>
        </div>
        <div className="flex items-center gap-2.5 text-[14px] text-muted">
          <Blob agent={2} size={26} />
          <i className="spinner" />
          Developer is building the page
        </div>
      </div>
    </div>
  );
}

const VOICE = [18, 34, 52, 30, 64, 44, 72, 38, 58, 26, 48, 70, 34, 56, 24, 42, 20];

export function PhoneCall() {
  return (
    <div className="flex flex-col items-center gap-[18px] pt-2.5 desk:gap-[26px]">
      <span className="bob block w-[150px] desk:w-[210px]">
        <Character agent={1} />
      </span>
      <div aria-hidden className="flex h-[74px] items-center gap-[5px]">
        {VOICE.map((height, index) => (
          <span key={index} className="voice-bar w-[7px] rounded bg-ink" style={{ height, animationDelay: `-${index * 0.13}s` }} />
        ))}
      </div>
      <span className="rounded-full bg-ink px-5 py-3 text-[16px] font-semibold text-white">Support, 02:14</span>
    </div>
  );
}

export function SourcedAnswer({ question = "Can I take my laptop abroad?", answer = "Yes, for up to 30 days. Tell IT a week before.", source = "Travel policy, page 4" }: { question?: string; answer?: string; source?: string }) {
  return (
    <div className="grid gap-3">
      <p className="justify-self-end rounded-[18px] rounded-br-[5px] bg-ink px-4 py-[11px] text-[16px] text-white">{question}</p>
      <div className="flex gap-[11px]">
        <Blob agent={3} size={36} />
        <div className="panel px-[17px] py-3.5 !text-[16px]">
          {answer}
          <span className="mt-[11px] flex w-max max-w-full items-center gap-2 rounded-[11px] bg-[#e8faf3] px-[11px] py-2 text-[14px] font-semibold">
            <FileText aria-hidden className="size-4 flex-none" />
            {source}
          </span>
        </div>
      </div>
    </div>
  );
}

const ROOMS = [
  { name: "Boathouse, 95 seats", note: "Free", picked: true },
  { name: "Mill Hall, 60 seats", note: "Too small", picked: false },
  { name: "Garden Rooms, 120 seats", note: "Taken", picked: false },
];

export function LiveBrowser() {
  return (
    <div className="panel relative -mb-1.5 overflow-hidden">
      <div className="flex items-center gap-[7px] bg-key px-[15px] py-[11px]">
        {["#ff5f57", "#febc2e", "#28c840"].map((dot) => (
          <i key={dot} className="size-2.5 rounded-full" style={{ background: dot }} />
        ))}
        <span className="ml-2 flex-1 truncate rounded-[9px] bg-white px-3 py-1.5 text-[14px] text-muted">boathouse.example/book</span>
      </div>
      <div className="grid gap-[9px] p-5">
        <b className="text-[19px] tracking-[-0.02em]">Book a room, May 14</b>
        {ROOMS.map((room) => (
          <div key={room.name} className={`flex justify-between gap-3 rounded-xl px-3.5 py-[11px] ${room.picked ? "bg-sky" : "bg-tile"}`}>
            {room.name}
            <b>{room.note}</b>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 bg-ink py-2.5 pl-4 pr-2.5 text-white">
        <span className="flex items-center gap-2.5">
          <Blob agent={3} size={28} />
          Researcher is browsing
        </span>
        <span className="whitespace-nowrap rounded-xl bg-white px-3 py-2 text-[14px] font-semibold text-ink">Take over</span>
      </div>
    </div>
  );
}

const DAY_PLAN: readonly { time: string; name: string; agent: AgentIndex; state: "done" | "now" | "later" }[] = [
  { time: "07:30", name: "Morning brief", agent: 4, state: "done" },
  { time: "09:00", name: "New orders", agent: 1, state: "done" },
  { time: "13:00", name: "Stock check", agent: 0, state: "now" },
  { time: "17:30", name: "Close the day", agent: 3, state: "later" },
];

export function RoutineList() {
  return (
    <div className="grid gap-2">
      {DAY_PLAN.map((item) => (
        <div key={item.name} className="panel flex items-center gap-3 !rounded-[17px] py-3 pl-3.5 pr-4">
          <span className="w-[46px] text-muted">{item.time}</span>
          <Blob agent={item.agent} size={30} />
          <b className="flex-1 text-[16px]">{item.name}</b>
          {item.state === "done" ? <Check aria-hidden className="size-5 text-ok" strokeWidth={2.6} /> : item.state === "now" ? <i className="spinner" /> : <span className="text-[14px] text-muted">Later</span>}
        </div>
      ))}
    </div>
  );
}

export function SkillNote() {
  return (
    <div className="panel px-5 py-[18px] !text-[16px]">
      <b className="text-[18px]">How we write quotes</b>
      <ol className="mt-3 list-decimal pl-[21px] leading-[1.65]">
        <li>Check the price list first.</li>
        <li>Add 21 days of validity.</li>
        <li>Over $10,000, ask Maya.</li>
      </ol>
    </div>
  );
}

export function QuoteApp() {
  return (
    <div className="panel px-5 py-[18px]">
      <div className="flex justify-between">
        <b className="text-[17px]">Quote calculator</b>
        <span className="text-muted">Everyone</span>
      </div>
      <div className="my-3.5 grid grid-cols-2 gap-[9px]">
        {[
          ["Chairs", "80"],
          ["Delivery", "Oslo"],
        ].map(([label, value]) => (
          <span key={label} className="rounded-xl bg-tile px-[13px] py-2.5">
            <span className="block text-[13.5px] text-muted">{label}</span>
            <b className="text-[19px]">{value}</b>
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-[14px] bg-peach px-[15px] py-[13px]">
        Total
        <b className="figure text-[31px]">$14,960</b>
      </div>
    </div>
  );
}

const CHAIRS = [
  { name: "Form", price: "$249", color: "#4f3fd9", wash: "#dce7ff" },
  { name: "Mira", price: "$289", color: "#e46a2e", wash: "#ffe3cc" },
  { name: "Lund", price: "$198", color: "#0c7f5c", wash: "#d5f7ea" },
];

export function ShopHelper() {
  return (
    <div className="grid gap-3">
      <p className="justify-self-end rounded-[18px] rounded-br-[5px] bg-ink px-4 py-[11px] text-[16px] text-white">A chair for long days, under $300</p>
      <div className="grid grid-cols-3 gap-[9px]">
        {CHAIRS.map((chair) => (
          <div key={chair.name} className="panel px-3 pb-3.5 pt-3">
            <span className="block rounded-[13px] py-3" style={{ background: chair.wash }}>
              <svg viewBox="0 0 80 90" aria-hidden className="mx-auto block w-[62%]">
                <rect x="18" y="8" width="44" height="34" rx="9" fill={chair.color} />
                <rect x="14" y="48" width="52" height="11" rx="5" fill={chair.color} />
                <path d="M20 59l-5 26M60 59l5 26M24 42v6M56 42v6" stroke="#23262f" strokeWidth="4.5" strokeLinecap="round" />
              </svg>
            </span>
            <b className="mt-2.5 block">{chair.name}</b>
            <span className="text-muted">{chair.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
