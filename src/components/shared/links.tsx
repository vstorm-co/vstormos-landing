import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { BrandIcon } from "@/components/brand-icon";
import { cloud, links } from "@/content";
import { asset } from "@/lib/site";

const TONES = { ink: "btn-ink", white: "btn-white", line: "btn-line" } as const;

/** Internal paths get the base path, anchors stay as they are, other sites open in a new tab. */
export function linkProps(href: string): { href: string; target?: "_blank"; rel?: "noreferrer" } {
  if (href.startsWith("http")) return { href, target: "_blank", rel: "noreferrer" };
  return { href: href.startsWith("#") ? href : asset(href) };
}

export function LinkButton({ href, tone = "ink", children }: { href: string; tone?: keyof typeof TONES; children: ReactNode }) {
  return (
    <a {...linkProps(href)} className={`btn ${TONES[tone]}`}>
      {children}
      <ArrowRight aria-hidden className="size-[18px]" strokeWidth={2.2} />
    </a>
  );
}

function StripeDot({ small = false }: { small?: boolean }) {
  return (
    <span className="stripe-dot" style={small ? { width: 28, height: 28 } : undefined}>
      <BrandIcon name="stripe" mono className={small ? "size-3.5" : "size-[18px]"} />
    </span>
  );
}

/** Straight to the Stripe checkout. */
export function PayButton({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  return (
    <a {...linkProps(cloud.checkout)} className={`btn btn-stripe ${compact ? "gap-2 !pl-2.5 !pr-4 !text-[16px]" : "btn-lg"} ${className}`}>
      <StripeDot small={compact} />
      Pay with Stripe
      <ArrowRight aria-hidden className="size-[19px]" strokeWidth={2.2} />
    </a>
  );
}

/** To the price on the same page, where the visitor picks a team size before paying. */
export function PriceButton() {
  return (
    <a href="#pricing" className="btn btn-stripe btn-lg !pr-7">
      <StripeDot />
      {cloud.cta}, {cloud.price}
    </a>
  );
}

export function SelfHostButton({ tone = "line" }: { tone?: "line" | "white" }) {
  return (
    <a {...linkProps(links.install)} className={`btn ${TONES[tone]}`}>
      <BrandIcon name="github" mono className="size-[19px]" />
      Run it yourself, free
    </a>
  );
}
