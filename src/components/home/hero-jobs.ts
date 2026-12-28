import type { LogoName } from "@/components/brand-icon";
import type { FolderId } from "@/components/folders/folders-data";

export type StepIcon = "search" | "app" | "table" | "workflow" | "visual" | "routine";

export interface HeroJob {
  /** The folder further down the page that shows this kind of result being made. */
  folder: FolderId;
  kind: string;
  title: string;
  ask: string;
  answer: string;
  detail: string;
  say: string;
  steps: readonly { icon: { logo: LogoName } | { symbol: StepIcon }; label: string }[];
  action: { title: string; note: string; confirm: string; done: string };
}

/** One request per agent, in the order of `AGENTS`. Sample data. */
export const HERO_JOBS: readonly HeroJob[] = [
  {
    folder: "apps",
    kind: "App",
    title: "Sales pulse",
    ask: "Make me a live page with our sales.",
    answer: "Your page is ready.",
    detail: "Saturday was the best day. The link stays the same when I update it.",
    say: "I built an app!",
    steps: [
      { icon: { logo: "gsheets" }, label: "Read the sales sheet" },
      { icon: { symbol: "search" }, label: "Compared two weeks" },
      { icon: { symbol: "app" }, label: "Published the app" },
    ],
    action: { title: "Share it with the team", note: "Anyone in your company can open it", confirm: "Share", done: "Shared with the team." },
  },
  {
    folder: "tables",
    kind: "Table",
    title: "Customer requests",
    ask: "Put our customer emails in a table.",
    answer: "Done, all six requests.",
    detail: "Two are urgent, so I wrote both replies.",
    say: "All in one table.",
    steps: [
      { icon: { logo: "gmail" }, label: "Read six new emails" },
      { icon: { symbol: "table" }, label: "Made the table" },
      { icon: { symbol: "search" }, label: "Found the urgent ones" },
    ],
    action: { title: "Send the two replies", note: "To Maya and Tom", confirm: "Send", done: "Both replies sent." },
  },
  {
    folder: "workflows",
    kind: "Workflow",
    title: "Bug to fix",
    ask: "When a bug comes in, fix it and tell the team.",
    answer: "I built that workflow.",
    detail: "It’s working on a bug right now, and stops for you before it merges.",
    say: "It runs by itself.",
    steps: [
      { icon: { logo: "github" }, label: "Connected GitHub" },
      { icon: { logo: "slack" }, label: "Added Slack messages" },
      { icon: { symbol: "workflow" }, label: "Tested every step" },
    ],
    action: { title: "Merge the fix", note: "All 48 tests pass", confirm: "Merge", done: "Merged. The team knows." },
  },
  {
    folder: "visuals",
    kind: "Visual",
    title: "Van calculator",
    ask: "When does an electric van pay off?",
    answer: "That depends on your miles.",
    detail: "At 60 a day it takes two years and four months.",
    say: "I drew it for you!",
    steps: [
      { icon: { logo: "gdrive" }, label: "Read both quotes" },
      { icon: { symbol: "search" }, label: "Worked out the costs" },
      { icon: { symbol: "visual" }, label: "Drew the chart" },
    ],
    action: { title: "Save it as an app", note: "So the whole team can use it", confirm: "Save", done: "Saved to Apps." },
  },
  {
    folder: "routines",
    kind: "Routine",
    title: "Friday newsletter",
    ask: "Write our newsletter every Friday.",
    answer: "Here’s the first one.",
    detail: "I’ll write a new one each week and ask before it goes out.",
    say: "See you Friday!",
    steps: [
      { icon: { logo: "notion" }, label: "Read your notes" },
      { icon: { logo: "gdrive" }, label: "Learned your tone" },
      { icon: { symbol: "routine" }, label: "Set it for Fridays" },
    ],
    action: { title: "Turn the routine on", note: "Fridays at 09:00", confirm: "Turn on", done: "It’s on." },
  },
];
