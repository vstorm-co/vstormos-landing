import { CountUp } from "@/components/count-up";
import { Reveal } from "@/components/ui";
import { figures, pilots } from "@/content";
import { asset } from "@/lib/site";

export function Statement() {
  return (
    <section className="bg-paper px-5 pb-24 pt-20 md:px-8 md:pb-32 md:pt-28">
      <div className="mx-auto max-w-[1176px]">
        <Reveal className="grid items-end gap-6 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <h2 className="display-tight text-balance text-[clamp(2.6rem,5vw,5rem)] font-medium leading-[.99]">
            A question today.{" "}
            <span className="text-accent">A routine tomorrow.</span>
          </h2>
          <p className="max-w-[44ch] text-pretty text-[17px] leading-relaxed text-ink-soft md:text-[19px]">
            Ask about one invoice in chat. Connect the ledger and schedule a
            check for every new invoice. In the morning, Finance can open the
            matches and decide what to do.
          </p>
        </Reveal>
        <ol className="my-12 grid gap-3 md:my-16 md:grid-cols-3">
          {[
            [
              "18:00",
              "You finish for the day.",
              "The invoice check is on the schedule.",
              "peach",
            ],
            [
              "22:00",
              "Finance checks the ledger.",
              "The agent matches the supplier, invoice ID and total.",
              "lavender",
            ],
            [
              "07:00",
              "One match needs review.",
              "Your team gets the invoice alongside the original payment.",
              "mist-mint",
            ],
          ].map(([time, title, body, agent], i) => (
            <li
              key={time}
              className="relative isolate overflow-hidden rounded-[26px] bg-violet-deep p-7 text-white md:p-8"
            >
              <img
                src={asset(
                  "/images/" +
                    ["hero-bg", "night", "meadow-bg"][i] +
                    "-1600.webp",
                )}
                className="absolute inset-0 -z-20 size-full object-cover"
                alt=""
                loading="lazy"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-b from-violet-deep/65 via-violet-deep/15 to-[#110c2d]" />
              <div className="flex items-start justify-between">
                <span className="font-display text-[clamp(2.55rem,4vw,4rem)] font-medium leading-none tracking-[-.05em] tabular-nums">
                  {time}
                </span>
                <img
                  alt=""
                  src={asset("/images/" + agent + ".webp")}
                  width="78"
                  height="78"
                  loading="lazy"
                  className="w-16 rotate-12 md:w-[26%]"
                />
              </div>
              <h3 className="mt-24 text-balance font-display text-[24px] font-medium leading-[1.08] tracking-[-.03em] md:mt-36">
                {title}
              </h3>
              <p className="mt-2 text-pretty text-[15px] leading-snug text-white/90">
                {body}
              </p>
            </li>
          ))}
        </ol>
        <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {figures.map((figure) => (
            <div
              key={figure.label}
              className="flex flex-col-reverse justify-end border-l border-line-strong pl-5"
            >
              <dt className="mt-1.5 max-w-[26ch] text-pretty text-[14px] leading-snug text-ink-soft">
                {figure.label}
              </dt>
              <dd className="display-tight text-[clamp(1.7rem,3.8vw,3rem)] font-medium text-accent">
                <CountUp value={figure.value} />
              </dd>
            </div>
          ))}
        </dl>

        <Reveal
          delay={0.1}
          className="mt-14 border-t border-line pt-8 md:mt-20"
        >
          <div className="grid gap-8 md:grid-cols-[minmax(0,0.8fr)_repeat(3,minmax(0,1fr))] md:gap-0">
            <div className="md:pr-8">
              <p className="text-[15px] font-semibold text-ink">
                In pilots today
              </p>
              <p className="mt-1.5 text-pretty text-[13.5px] leading-snug text-muted">
                Their names stay theirs until they choose to share them.
              </p>
            </div>
            {pilots.map((pilot) => (
              <div
                key={pilot.sector}
                className="md:border-l md:border-line md:px-8"
              >
                <p className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-faint">
                  {pilot.sector}
                </p>
                <p className="mt-2 text-pretty text-[15px] leading-relaxed text-ink">
                  {pilot.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
