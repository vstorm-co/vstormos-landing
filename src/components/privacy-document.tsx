import type { ReactNode } from "react";

import { SitePage } from "@/components/shared/site-page";
import { asset } from "@/lib/site";

export const privacyUpdated = "2026-12-04";

const DOCUMENTS = [
  { path: "/privacy/", label: "AgenticOS" },
  { path: "/privacy/ios/", label: "iPhone and iPad app" },
] as const;

export function PrivacyDocument({ title, path, children }: { title: string; path: (typeof DOCUMENTS)[number]["path"]; children: ReactNode }) {
  return (
    <SitePage buy="/#pricing">
      <div className="wrap pb-[76px] pt-10 desk:pb-[130px] desk:pt-[88px]">
        <div className="mx-auto max-w-[900px]">
          <h1 className="title text-center">{title}</h1>
          <p className="mt-4 text-center text-muted">
            Last updated <time dateTime={privacyUpdated}>December 4, 2026</time>
          </p>
          <nav aria-label="Privacy documents" className="my-7 flex flex-wrap justify-center gap-2 desk:my-9">
            {DOCUMENTS.map((document) => (
              <a key={document.path} href={asset(document.path)} aria-current={document.path === path ? "page" : undefined} className="key aria-[current=page]:!bg-ink aria-[current=page]:text-white">
                {document.label}
              </a>
            ))}
          </nav>
          <div className="card prose !block px-5 pb-6 pt-3 desk:px-[70px] desk:pb-14 desk:pt-9">{children}</div>
        </div>
      </div>
    </SitePage>
  );
}
