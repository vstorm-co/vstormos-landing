import type { ReactNode } from "react";

import { Footer } from "@/components/footer";
import { Nav, type NavPath } from "@/components/nav";
import { PauseOffscreen } from "@/components/shared/idle";
import { PageMotion } from "@/components/shared/motion";
import { PayBar } from "@/components/shared/pay-bar";

/** The frame every page shares. `buy` says where the price is when the page has none of its own. */
export function SitePage({ current, buy, children }: { current?: NavPath; buy?: string; children: ReactNode }) {
  return (
    <>
      <div className="page">
        <Nav current={current} buy={buy} />
        <main id="content">{children}</main>
        <PayBar />
      </div>
      <Footer />
      <PauseOffscreen />
      <PageMotion />
    </>
  );
}
