import type { ReactNode } from "react";

import { Logo } from "@/components/logo";
import { asset } from "@/lib/site";

export const privacyUpdated = "2026-12-04";

export function PrivacyDocument({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="studio-privacy min-h-svh bg-paper text-ink">
      <a href="#content" className="sr-only focus:not-sr-only focus:m-4 focus:inline-block">
        Skip to privacy information
      </a>
      <header className="border-b border-ink/10">
        <div className="mx-auto max-w-[820px] px-5 py-5 sm:px-8">
          <a href={asset("/")} aria-label="AgenticOS home">
            <Logo />
          </a>
        </div>
      </header>
      <main id="content" tabIndex={-1} className="mx-auto max-w-[820px] px-5 pb-16 pt-12 sm:px-8 sm:pt-16">
        <h1 className="display-tight text-[clamp(2rem,6vw,3.5rem)] font-medium">{title}</h1>
        <p className="mt-3 text-sm text-ink-soft">
          Last updated <time dateTime={privacyUpdated}>December 4, 2026</time>
        </p>
        <div className="mt-8 space-y-4 leading-relaxed [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-9 [&_h2]:text-[1.4rem] [&_h2]:font-semibold [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
          {children}
        </div>
      </main>
    </div>
  );
}
