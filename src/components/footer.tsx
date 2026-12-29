import { Scene } from "@/components/scenes/scene";
import { linkProps, PayButton } from "@/components/shared/links";
import { links, vstorm } from "@/content";

const COLUMNS = [
  {
    title: "Product",
    items: [
      { label: "Product tour", href: "/product/" },
      { label: "AgenticOS Cloud", href: "/cloud/" },
      { label: "Use cases", href: "/product/#use-cases" },
      { label: "AI plans and models", href: "/cloud/#models" },
      { label: "Compare", href: "/compare/" },
    ],
  },
  {
    title: "Build",
    items: [
      { label: "For developers", href: "/developers/" },
      { label: "Documentation", href: links.docs },
      { label: "HTTP API", href: links.api },
      { label: "Release notes", href: links.releaseNotes },
      { label: "GitHub", href: links.repo },
    ],
  },
  {
    title: "Vstorm",
    items: [
      { label: "Rollout with Vstorm", href: "/cloud/#rollout" },
      { label: "Case studies", href: vstorm.caseStudies },
      { label: "Schedule a meeting", href: vstorm.meeting },
      { label: "Contact", href: vstorm.contact },
      { label: "Privacy", href: "/privacy/" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(#6a55ff,#3a2bb4)] pt-14 text-white desk:pt-[90px]">
      <div className="wrap grid grid-cols-2 gap-x-5 gap-y-9 tab:grid-cols-3 desk:grid-cols-[1.5fr_1fr_1fr_1fr] desk:gap-10">
        <div className="col-span-full desk:col-span-1">
          <h2 className="mb-6 max-w-[340px] text-[33px] font-semibold leading-[1.04] tracking-[-0.045em] desk:text-[46px]">Drop by. They’re friendly.</h2>
          <PayButton />
        </div>
        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <b className="mb-1.5 block text-[16px]">{column.title}</b>
            {column.items.map((item) => (
              <a key={item.label} {...linkProps(item.href)} className="flex min-h-11 items-center text-[16px] text-white/80 transition-colors hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
        ))}
      </div>
      <Scene name="letters" crop={[0, 215, 1280, 435]} />
    </footer>
  );
}
