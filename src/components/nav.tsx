"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { BrandIcon } from "@/components/brand-icon";
import { Logo } from "@/components/logo";
import { cloud, links } from "@/content";
import { STARS_AT_BUILD } from "@/lib/contributors.generated";
import { asset } from "@/lib/site";

const PAGES = [
  { path: "/product/", label: "Product" },
  { path: "/use-cases/", label: "Use cases" },
  { path: "/subscriptions/", label: "Subscriptions" },
  { path: "/developers/", label: "Developers" },
  { path: "/compare/", label: "Compare" },
] as const;

const MORE = [
  { path: "/rollout/", label: "Rollout" },
  { path: "/cloud/", label: "AgenticOS Cloud" },
] as const;

export type NavPath = (typeof PAGES)[number]["path"];

/** `buy` is where the price is: on the same page, unless the page has none. */
export function Nav({ current, buy = "#pricing" }: { current?: NavPath; buy?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  const buyHref = buy.startsWith("#") ? buy : asset(buy);
  const price = <span className="rounded-2xl bg-mint px-2.5 py-1 text-[14px] text-ink desk:max-[1180px]:hidden">{cloud.price}</span>;

  return (
    <header className="site-header sticky top-0 z-40 bg-white/95 py-2.5 text-[15px] shadow-[0_1px_0_rgb(12_14_20/0.07)] backdrop-blur-sm desk:py-3">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-10 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <div className="flex items-center justify-between px-3.5 desk:mx-auto desk:grid desk:w-[min(1200px,calc(100%-80px))] desk:grid-cols-[1fr_auto_1fr] desk:px-0 wide:w-[min(1400px,calc(100%-80px))]">
        <a href={asset("/")} className="flex min-h-11 items-center justify-self-start">
          <Logo className="h-6 w-auto desk:h-[27px]" />
        </a>
        <nav aria-label="Main" className="hidden gap-1 desk:flex">
          {PAGES.map((page) => (
            <a
              key={page.path}
              href={asset(page.path)}
              aria-current={page.path === current ? "page" : undefined}
              className="flex min-h-11 items-center rounded-full px-3 font-medium transition-colors hover:bg-key aria-[current]:bg-key min-[1180px]:px-3.5"
            >
              {page.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center justify-end gap-2 desk:gap-4">
          <a href={links.repo} target="_blank" rel="noreferrer" aria-label={`AgenticOS on GitHub, ${STARS_AT_BUILD} stars`} className="hidden min-h-11 items-center gap-2 font-medium min-[1180px]:flex">
            <BrandIcon name="github" mono className="size-[18px]" />
            {STARS_AT_BUILD}
          </a>
          <a href={buyHref} className="btn btn-ink btn-sm max-desk:!pr-2 desk:max-[1180px]:!px-[18px]">
            <span className="desk:hidden">Get it</span>
            <span className="max-desk:hidden">{cloud.cta}</span>
            {price}
          </a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close menu" : "Open menu"} className="grid size-11 place-items-center rounded-full bg-key desk:hidden">
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="site-menu" aria-label="Menu" className="enter absolute inset-x-2.5 top-[70px] rounded-3xl bg-white px-5 py-3 shadow-[0_24px_60px_rgb(5_7_14/0.28)] desk:hidden">
          {[...PAGES, ...MORE].map((page) => (
            <a key={page.path} href={asset(page.path)} aria-current={page.path === current ? "page" : undefined} className="flex min-h-[52px] items-center text-[19px] font-semibold aria-[current]:text-stripe">
              {page.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
