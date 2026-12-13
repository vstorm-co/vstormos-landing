"use client";

import { ArrowDownToLine, ArrowRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { GithubStars } from "@/components/github-stars";
import { Logo } from "@/components/logo";
import { nav, vstorm } from "@/content";
import { watchPageScroll } from "@/lib/page-scroll";

const SECTIONS = nav.flatMap((item) => {
  const id = "section" in item ? item.section : item.href.startsWith("#") ? item.href.slice(1) : null;
  return id ? [{ id, href: item.href }] : [];
});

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
      const sections = SECTIONS.flatMap(({ id, href }) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box ? [{ href, from: box.top + offset, to: box.bottom + offset }] : [];
      });
      return (y) => {
        const next = sections.find(({ from, to }) => y >= from && y < to)?.href ?? null;
        if (previous !== next) {
          previous = next;
          setActive(next);
        }
        if (wasSolid !== (y > threshold)) {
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
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const light = !alwaysSolid && !solid && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-200 ${
        light
          ? "bg-transparent"
          : "bg-paper shadow-[0_1px_0_var(--color-line)]"
      }`}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-4 px-5 md:h-[72px] md:px-8">
        <a href={`${home}#top`} aria-label="AgenticOS home" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo tone={light ? "light" : "dark"} />
        </a>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {nav.map((item) => {
            const current = item.href === active;
            const external = item.href.startsWith("http");
            return (
              <li key={item.label}>
                <a
                  href={item.href.startsWith("#") ? `${home}${item.href}` : item.href}
                  aria-current={current ? "true" : undefined}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className={`relative rounded-full px-3 py-2 text-[14.5px] 2xl:px-3.5 font-medium transition-colors ${
                    light
                      ? "text-white/80 hover:text-white"
                      : current
                        ? "bg-ink/[0.06] text-ink"
                        : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {item.label}
                  {external ? <span aria-hidden className="ml-0.5 text-[11px] opacity-50">↗</span> : null}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <GithubStars tone={light ? "light" : "dark"} compact />
          </div>
          <a
            href={`${home}#desktop-install`}
            title="Download the desktop app"
            className={`hidden h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 text-[14px] font-medium transition-colors sm:inline-flex ${
              light ? "border-white/40 text-white hover:bg-white/10" : "border-ink/15 text-ink hover:bg-ink/[0.05]"
            }`}
          >
            <ArrowDownToLine className="size-4" aria-hidden />
            Download
          </a>
          <a
            href={vstorm.contact}
            target="_blank"
            rel="noreferrer"
            className={`shine hidden h-9 shrink-0 items-center whitespace-nowrap gap-1.5 rounded-full px-4 text-[14px] font-medium transition-colors sm:inline-flex ${
              light ? "bg-white text-ink hover:bg-blob" : "bg-ink text-white hover:bg-violet"
            }`}
          >
            Book a demo
            <ArrowRight className="size-4" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`inline-flex size-10 items-center justify-center rounded-full transition-colors xl:hidden ${
              light ? "text-white hover:bg-white/10" : "text-ink hover:bg-ink/[0.05]"
            }`}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-paper xl:hidden"
          >
            <div className="px-5 pb-6 pt-2">
              <ul className="flex flex-col">
                {nav.map((item) => (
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
