import type { capabilityGroups } from "@/content";
import { asset } from "@/lib/site";
import "./studio-art.css";

export type Artwork =
  (typeof capabilityGroups)[number]["art"] | "memory_files" | "clock";

function portrait(name: string, x: number, y: number, size: number) {
  return (
    <image
      className="studio-actor"
      x={x}
      y={y}
      width={size}
      height={size}
      href={asset("/images/" + name + ".webp")}
    />
  );
}

function illustration(id: Artwork) {
  switch (id) {
    case "knowledge":
      return (
        <>
          <g transform="rotate(-9 178 140)">
            <rect
              x="83"
              y="58"
              width="211"
              height="166"
              rx="14"
              fill="#c6cbf7"
            />
            <rect x="92" y="51" width="211" height="166" rx="14" fill="white" />
            <path
              d="M118 84h91m-91 20h150m-150 20h142m-142 20h107"
              stroke="#cecfe2"
              strokeWidth="7"
            />
            <rect
              x="113"
              y="113"
              width="160"
              height="22"
              rx="4"
              fill="#ffb479"
              opacity=".56"
            />
          </g>
          <g className="studio-token">
            <rect
              x="198"
              y="95"
              width="113"
              height="38"
              rx="19"
              fill="#35295c"
            />
            <text x="254" y="119" fill="white">
              p. 12
            </text>
          </g>
          {portrait("lavender", 252, 117, 96)}
        </>
      );
    case "browser_use":
      return (
        <>
          <rect x="68" y="43" width="284" height="151" rx="16" fill="white" />
          <path d="M69 79h282" stroke="#e8e4ed" strokeWidth="2" />
          <path
            d="M88 61h.1m10 0h.1m10 0h.1"
            stroke="#b3afbf"
            strokeWidth="6"
          />
          <rect x="92" y="98" width="86" height="74" rx="8" fill="#e2ecfe" />
          <path d="M201 110h109m-109 17h74" stroke="#d4daed" strokeWidth="7" />
          <rect x="196" y="148" width="80" height="23" rx="11" fill="#5749cc" />
          {portrait("peach", 84, 96, 98)}
          <g className="studio-token">
            <path
              d="M248 153l12 41 8-16 17-5Z"
              fill="#241f3e"
              stroke="white"
              strokeWidth="3"
            />
          </g>
        </>
      );
    case "memory_files":
    case "sandbox":
      return (
        <>
          <path
            d="M105 160V69Q105 52 122 52H178L196 70H298Q315 70 315 87V160Z"
            fill="#eb925c"
          />
          <g className="studio-token" transform="rotate(8 230 114)">
            <rect
              x="135"
              y="59"
              width="154"
              height="110"
              rx="12"
              fill="white"
            />
            <path d="M158 87h103m-103 18h56" stroke="#dbd7ef" strokeWidth="7" />
          </g>
          <path
            d="M95 116Q92 102 110 102H310Q328 102 325 116L310 179Q307 192 291 192H129Q113 192 110 179Z"
            fill="#ffba88"
          />
          {portrait("mist-mint", 205, 103, 114)}
        </>
      );
    case "subagents":
      return (
        <>
          <ellipse
            cx="210"
            cy="121"
            rx="164"
            ry="62"
            transform="rotate(-14 210 121)"
            stroke="#9c96d5"
            fill="none"
          />
          <ellipse
            cx="210"
            cy="121"
            rx="164"
            ry="62"
            transform="rotate(14 210 121)"
            stroke="#afa3e2"
            fill="none"
          />
          <g className="studio-token">
            {portrait("mist-mint", 38, 65, 84)}
            {portrait("peach", 289, 86, 88)}
          </g>
          {portrait("lavender", 132, 49, 163)}
        </>
      );
    case "guardrails":
      return (
        <>
          <rect x="96" y="42" width="228" height="152" rx="19" fill="white" />
          <path d="M122 77h85m-85 20h141" stroke="#dad8e7" strokeWidth="8" />
          <rect
            x="120"
            y="121"
            width="178"
            height="48"
            rx="13"
            fill="#d4f4e9"
          />
          <path
            className="studio-token"
            d="M174 143l8 9 15-17"
            stroke="#196150"
            fill="none"
            strokeWidth="4"
          />
          <text x="238" y="150" fill="#196150">
            Allow
          </text>
          {portrait("mist-mint", 245, 39, 106)}
        </>
      );
    case "channel_tools":
      return (
        <>
          <g className="studio-token">
            {[
              12, 18, 29, 53, 85, 42, 24, 17, 28, 44, 31, 104, 75, 47, 83, 56,
              89, 20, 36, 49, 72, 82, 44, 25, 55, 78, 94, 58, 27, 42, 24, 10,
            ].map((h, i) => (
              <rect
                key={i}
                x={52 + 10 * i}
                y={122 - h / 2}
                width="4.5"
                height={h}
                rx="2.25"
                fill={i % 3 === 0 ? "#9987ed" : "#5950b9"}
              />
            ))}
          </g>
          {portrait("peach", 152, 65, 122)}
        </>
      );
    case "clock":
      return (
        <>
          <circle cx="210" cy="121" r="85" fill="#fff" />
          <g className="studio-token">
            <path
              d="M210 59v62l42 19"
              fill="none"
              stroke="#4f3fd9"
              strokeWidth="8"
            />
          </g>
          {portrait("lavender", 107, 106, 108)}
        </>
      );
  }
}

export function StudioArt({ id }: { id: Artwork }) {
  return (
    <div className="studio-art" data-art={id} aria-hidden="true">
      <svg
        viewBox="0 0 420 236"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g className="studio-scene">{illustration(id)}</g>
      </svg>
    </div>
  );
}
