"use client";

import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { vstorm } from "@/content";
import { watchPageScroll } from "@/lib/page-scroll";
import { asset } from "@/lib/site";

/**
 * A small "Book a demo" pill in the corner once the hero has scrolled away, on
 * phones too. It steps aside where it would cover the product movie or workflow illustration, and where
 * the page already asks the same thing: the pricing, the Vstorm section and the footer.
 */
export function FloatingCta() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const quiet = ["platform", "how", "workflow-motion", "subscriptions", "releases", "pricing", "vstorm", "faq"];
    const hero = document.getElementById("top");
    if (!hero) return;
    const footer = document.querySelector("footer");
    let previous = false;
    return watchPageScroll(() => {
      const offset = window.scrollY;
      const height = window.innerHeight;
      const start = hero.getBoundingClientRect().bottom + offset;
      const end = footer ? footer.getBoundingClientRect().top + offset - height : Infinity;
      const excluded = quiet.flatMap((id) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box ? [{ from: box.top + offset - height * 0.6, to: box.bottom + offset - height * 0.4 }] : [];
      });
      return (y) => {
        const show = y > start && y < end && !excluded.some(({ from, to }) => y > from && y < to);
        if (show !== previous) {
          previous = show;
          setShown(show);
        }
      };
    });
  }, []);

  return (
    <AnimatePresence>
      {shown ? (
        <motion.a
          href={vstorm.contact}
          aria-label="Book a demo"
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="shine group fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-12 items-center gap-2.5 rounded-full bg-ink py-1.5 pl-1.5 pr-4 text-[14px] font-medium text-white shadow-[0_20px_40px_-14px_rgba(22,20,31,0.6)] ring-1 ring-white/10 transition-colors hover:bg-violet md:bottom-7 md:right-7 md:gap-3 md:pr-5 md:text-[14.5px]"
        >
          <span className="flex -space-x-2">
            {vstorm.call.hosts.map((host) => (
              <img key={host.name} src={asset(host.photo)} alt="" width={36} height={36} className="size-9 rounded-full object-cover ring-2 ring-ink" />
            ))}
          </span>
          {/* Short on phones so the pill covers less of the column it floats over. */}
          <span className="sm:hidden">Demo</span>
          <span className="hidden sm:inline">Book a demo</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
