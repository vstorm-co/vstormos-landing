import type { FolderId } from "@/components/folders/folders-data";

const BARS = [38, 44, 40, 52, 66, 84, 62];
const ROWS = [
  { person: "#ff9fc6", width: 50, urgent: true },
  { person: "#ffc24b", width: 38, urgent: true },
  { person: "#bbd1ff", width: 58, urgent: false },
  { person: "#5fe0b4", width: 44, urgent: false },
];

const WASH: Record<FolderId, string> = { apps: "#eaf0ff", tables: "#ffe4ef", workflows: "#fff1cf", visuals: "#e0f9ef", routines: "#ffe9d6" };

function Drawing({ kind }: { kind: FolderId }) {
  switch (kind) {
    case "apps":
      return BARS.map((height, day) => <rect key={day} x={24 + day * 23} y={104 - height} width="16" height={height} rx="4" fill={day === 5 ? "#ff8a4c" : "#4f3fd9"} />);
    case "tables":
      return ROWS.map((row, index) => (
        <g key={row.person} transform={`translate(0 ${index * 23})`}>
          <rect x="22" y="20" width="156" height="17" rx="5" fill="#fff" />
          <circle cx="33" cy="28.5" r="5" fill={row.person} />
          <rect x="44" y="26" width={row.width} height="5" rx="2.5" fill="#101216" fillOpacity=".5" />
          <rect x="140" y="24" width="30" height="9" rx="4" fill={row.urgent ? "#c2337a" : "#5fe0b4"} />
        </g>
      ));
    case "workflows":
      return (
        <>
          <path d="M54 60C78 60 72 32 92 32M54 60C78 60 72 88 92 88M126 32C146 32 142 60 156 60M126 88C146 88 142 60 156 60" fill="none" stroke="#101216" strokeWidth="3" />
          <rect x="18" y="46" width="38" height="28" rx="8" fill="#fff" />
          <rect x="90" y="18" width="38" height="28" rx="8" fill="#ffc24b" />
          <rect x="90" y="74" width="38" height="28" rx="8" fill="#fff" />
          <rect x="146" y="46" width="38" height="28" rx="8" fill="#101216" />
        </>
      );
    case "visuals":
      return (
        <>
          <path d="M86 66L178 26V46Z" fill="#5fe0b4" />
          <path d="M22 96L178 26" stroke="#7a7f8c" strokeWidth="5" strokeLinecap="round" />
          <path d="M22 78L178 46" stroke="#0c7f5c" strokeWidth="5" strokeLinecap="round" />
          <circle cx="86" cy="66" r="7" fill="#fff" stroke="#101216" strokeWidth="4" />
        </>
      );
    case "routines":
      return (
        <>
          {BARS.map((_, day) => (
            <rect key={day} x={20 + day * 23.5} y={day === 4 ? 24 : 34} width="19" height={day === 4 ? 72 : 52} rx="7" fill={day === 4 ? "#ffa767" : "#fff"} />
          ))}
          <path d="M118 60l4 4 8-9" fill="none" stroke="#101216" strokeWidth="3" strokeLinecap="round" />
        </>
      );
  }
}

/** A small picture of what the agent just made. Decorative: the title sits next to it. */
export function HeroThumb({ kind }: { kind: FolderId }) {
  return (
    <svg viewBox="0 0 200 120" aria-hidden preserveAspectRatio="xMidYMid slice" className="block size-full" style={{ background: WASH[kind] }}>
      <Drawing kind={kind} />
    </svg>
  );
}
