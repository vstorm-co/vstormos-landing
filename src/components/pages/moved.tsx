import type { Metadata } from "next";

import { Character } from "@/components/shared/character";
import { SitePage } from "@/components/shared/site-page";
import { asset, PAGE_URL } from "@/lib/site";

/** Metadata for an address that now lives inside another page. */
export function movedMetadata(title: string, to: string): Metadata {
  return { title, alternates: { canonical: `${PAGE_URL}${to.replace(/#.*/, "")}` }, robots: { index: false, follow: true } };
}

/** A static host cannot answer with a redirect, so the page itself sends the visitor on. */
export function Moved({ to, label }: { to: string; label: string }) {
  return (
    <SitePage buy="/#pricing">
      <meta httpEquiv="refresh" content={`0;url=${asset(to)}`} />
      <section className="section">
        <div className="wrap flex flex-col items-center gap-6 text-center">
          <span aria-hidden className="bob block w-[120px]">
            <Character agent={0} />
          </span>
          <h1 className="title">This page has moved.</h1>
          <a href={asset(to)} className="btn btn-ink">
            {label}
          </a>
        </div>
      </section>
      <div className="section-end" />
    </SitePage>
  );
}
