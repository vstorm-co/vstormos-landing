import { ArrowUpRight } from "lucide-react";

import { ServiceIcon } from "@/components/brand-icon";
import { ButtonLink, Reveal, SplitHeading } from "@/components/ui";
import {
  companyModels,
  links,
  subscriptionRoutes,
  subscriptionTerms,
} from "@/content";
import { SubscriptionPreview } from "@/components/subscription-preview";
import { asset } from "@/lib/site";

/** Personal plans, with company keys and own models beside them: the subscription angle never stands alone. */
export function Subscriptions({ onPage = false }: { onPage?: boolean }) {
  return (
    <section
      id="subscriptions"
      className="bg-paper px-5 pb-24 md:px-8 md:pb-32"
    >
      <div className="mx-auto max-w-[1240px]">
        {onPage ? null : (
          <SplitHeading
            eyebrow="Your subscriptions"
            title="Use the AI plans"
            muted="your team already has."
            body="Choose from 28 model providers. People can use their subscriptions in chat. Shared work runs on company accounts or models on your servers."
          />
        )}

        <div
          className={`grid gap-4 lg:grid-cols-[minmax(0,1.13fr)_minmax(0,0.87fr)] lg:gap-5 ${onPage ? "" : "mt-14"}`}
        >
          <Reveal className="h-full">
            <SubscriptionPreview />
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <ul className="flex h-full flex-col divide-y divide-line rounded-[24px] bg-card px-6 ring-1 ring-line md:px-8">
              {subscriptionRoutes.map((route) => (
                <li key={route.id} className="py-6 md:py-7">
                  <h3 className="display-tight text-[22px] font-medium leading-tight text-ink">
                    {route.title}
                  </h3>
                  <p className="mt-2 text-pretty text-[15px] leading-relaxed text-muted">
                    {route.body}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {route.plans.map((plan) => (
                      <li
                        key={plan.name}
                        className="flex items-center gap-1.5 py-1 pr-3 text-[12.5px] font-medium text-ink"
                      >
                        {plan.logo && (
                          <ServiceIcon name={plan.logo} className="size-4" />
                        )}
                        {plan.name}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.05} className="mt-5">
          <div className="flex flex-col gap-4 rounded-[22px] bg-card p-6 ring-1 ring-line md:flex-row md:items-center md:gap-8 md:p-7">
            <div className="flex shrink-0 items-center gap-2.5">
              <h3 className="font-display text-[19px] font-medium tracking-[-0.02em] text-ink">
                {companyModels.title}
              </h3>
            </div>
            <p className="text-pretty text-[15px] leading-relaxed text-muted">
              {companyModels.body}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mx-auto mt-6 max-w-[90ch] text-pretty text-center text-[13px] leading-relaxed text-faint">
            {subscriptionTerms}
          </p>
        </Reveal>

        <Reveal
          delay={0.12}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          {onPage ? (
            <ButtonLink href={asset("/#quickstart")}>
              Run it in 10 minutes
            </ButtonLink>
          ) : (
            <ButtonLink href={asset("/subscriptions/")}>
              Every supported plan
            </ButtonLink>
          )}
          <ButtonLink href={links.subscriptionAccounts} tone="ghost-dark">
            How sign-in works <span aria-hidden>↗</span>
          </ButtonLink>
          {onPage ? null : (
            <a
              href={links.models}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 text-[14px] font-medium text-ink-soft underline decoration-line-strong underline-offset-4 hover:text-ink"
            >
              All model providers <ArrowUpRight className="size-3.5" />
            </a>
          )}
        </Reveal>
      </div>
    </section>
  );
}
