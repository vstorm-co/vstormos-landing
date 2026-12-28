"use client";

import { ArrowDownToLine, ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { GithubStars } from "@/components/github-stars";
import { Logo } from "@/components/logo";
import { cloud, links, vstorm } from "@/content";
import { asset } from "@/lib/site";
import { watchPageScroll } from "@/lib/page-scroll";

const sections = [
  [
    "Product",
    [
      ["Product overview", asset("/product/")],
      ["AgenticOS Cloud", asset("/cloud/")],
      ["Download the app", "#desktop-install"],
      ["Interactive tour", "#platform"],
      ["Compare platforms", asset("/compare/")],
      ["Capabilities", "#capabilities"],
      ["Subscriptions", "#subscriptions"],
      ["Integrations", "#integrations"],
      ["Security", "#control"],
      ["Deployment", "#ownership"],
    ],
  ],
  [
    "Solutions",
    [
      ["Meet the agents", "#in-action"],
      ["After hours", "#after-hours"],
      ["Company pilots", "#pilots"],
      ["Sales workflow", "#sales-flow"],
      ["Shared chat", "#together"],
      ["How it works", "#how"],
      ["Coding agents", "#coding"],
      ["Use cases", "#use-cases"],
      ["Example guides", asset("/use-cases/")],
      ["Rollout services", asset("/rollout/")],
    ],
  ],
  [
    "Resources",
    [
      ["Get started", "#quickstart"],
      ["Documentation", links.docs],
      ["Developers", asset("/developers/")],
      ["Subscription guide", asset("/subscriptions/")],
      ["Release notes", "#releases"],
      ["GitHub", links.repo],
      ["FAQ", "#faq"],
    ],
  ],
] as const;

const studioSections = sections
  .flatMap(([, items]) =>
    items.flatMap(([, href]) => (href.startsWith("#") ? [{ id: href.slice(1), href }] : [])),
  )
  .concat({ id: "pricing", href: "#pricing" });

function StudioNav({
  home,
  active,
  open,
  onMenu,
}: {
  home: string;
  active: string | null;
  open: boolean;
  onMenu: (show: boolean) => void;
}) {
  return (
    <nav aria-label="Main" className="crew-bar">
      <a
        href={home || "#top"}
        className="crew-brand"
        aria-label="AgenticOS home"
        onClick={() => onMenu(false)}
      >
        <Logo />
      </a>
      <div className="crew-menus">
        {sections.map(([title, items]) => (
          <details
            key={title}
            name="home-menu"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }
            }}
          >
            <summary>
              {title}
              <ChevronDown size={14} aria-hidden />
            </summary>
            <div>
              {items.map(([name, href]) => (
                <a
                  key={name}
                  href={href.startsWith("#") ? home + href : href}
                  aria-current={href === active ? "true" : undefined}
                  onClick={(event) => {
                    const panel = event.currentTarget.closest("details");
                    if (panel) panel.open = false;
                  }}
                >
                  {name}
                  <ArrowUpRight size={16} aria-hidden />
                </a>
              ))}
            </div>
          </details>
        ))}
        <a href={home + "#pricing"} aria-current={active === "#pricing" ? "true" : undefined}>
          Pricing
        </a>
      </div>
      <div className="crew-quick">
        <a href={vstorm.contact} target="_blank" rel="noreferrer">
          Book a demo
        </a>
        <a href={cloud.checkout} target="_blank" rel="noreferrer">
          {cloud.cta} <ArrowUpRight aria-hidden size={19} />
        </a>
      </div>
      <button
        type="button"
        className="crew-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => onMenu(!open)}
      >
        {open ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>
    </nav>
  );
}

/**
 * Highlight a link only while the matching section crosses the reading line.
 * Sections without a link should never inherit the previous section's label.
 */
function useNavigation(alwaysSolid: boolean) {
  const [active, setActive] = useState<string | null>(null);
  const [solid, setSolid] = useState(alwaysSolid);
  useEffect(() => {
    if (alwaysSolid) return;
    let previous: string | null = null;
    let wasSolid = false;
    return watchPageScroll(() => {
      const height = window.innerHeight;
      // Make the bar opaque before the first line of content passes underneath.
      const threshold = 26;
      const offset = window.scrollY - height * 0.35;
      const sections = studioSections.flatMap(({ id, href }) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box ? [{ href, from: box.top + offset, to: box.bottom + offset }] : [];
      });
      return (y) => {
        const next = sections.find(({ from, to }) => y >= from && y < to)?.href ?? null;
        if (previous !== next) {
          previous = next;
          setActive(next);
        }
        if (wasSolid !== y > threshold) {
          wasSolid = y > threshold;
          setSolid(wasSolid);
        }
      };
    });
  }, [alwaysSolid]);
  return { active, solid };
}

/**
 * Transparent at the top, then opaque while the page scrolls under the navigation.
 * `home` is prefixed to the in-page links, so a page other than the home page
 * (`asset("/")`) sends them back to the home page's sections. `solid` keeps the
 * paper bar from the start, for a page whose top band is light.
 */
export function Nav({ home = "", solid: alwaysSolid = false }: { home?: string; solid?: boolean }) {
  const [open, setOpen] = useState(false);
  const { active, solid } = useNavigation(alwaysSolid);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 951px)");
    const closeOnResize = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnResize);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", closeOnResize);
    };
  }, [open]);

  const light = !alwaysSolid && !solid && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-200 ${
        light ? "bg-transparent" : "bg-paper shadow-[0_1px_0_var(--color-line)]"
      }`}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <StudioNav active={active} home={home} open={open} onMenu={setOpen} />
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-line bg-paper xl:hidden"
          >
            <div className="px-5 pb-6 pt-2">
              <ul className="flex flex-col">
                {[
                  ...sections.flatMap(([, items]) => items.map(([label, href]) => ({ label, href }))),
                  { label: "Pricing", href: "#pricing" },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href.startsWith("#") ? `${home}${item.href}` : item.href}
                      onClick={() => setOpen(false)}
                      aria-current={item.href === active ? "true" : undefined}
                      {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="flex items-center justify-between border-b border-line py-4 text-[17px] font-medium text-ink"
                    >
                      {item.label}
                      <ArrowRight className="size-4 text-faint" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <GithubStars tone="dark" />
                <a
                  href={`${home}#desktop-install`}
                  onClick={() => setOpen(false)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/15 px-4 text-[14px] font-medium text-ink"
                >
                  <ArrowDownToLine className="size-4" aria-hidden />
                  Download the app
                </a>
                <a
                  href={vstorm.contact}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-[14px] font-medium text-white"
                >
                  Book a demo
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
