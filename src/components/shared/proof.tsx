import { BrandIcon } from "@/components/brand-icon";
import { Character } from "@/components/shared/character";
import { linkProps } from "@/components/shared/links";
import { Section } from "@/components/shared/section";
import { StarCount } from "@/components/shared/star-count";
import { links } from "@/content";
import { CONTRIBUTORS } from "@/lib/contributors.generated";
import { asset } from "@/lib/site";

const PILOTS = [
  { who: "An industrial group in Austria", what: "Several companies, each with its own data." },
  { who: "An engineering firm in Norway", what: "On its own servers, for engineers and a client." },
  { who: "A marketing agency", what: "Planning a team of agents for client work." },
];

export function Proof() {
  return (
    <Section title="Built in the open.">
      <div className="bento">
        <a {...linkProps(links.repo)} className="card span-4 min-h-[230px] justify-between px-[22px] py-[26px] desk:min-h-[360px] desk:p-[34px]" style={{ background: "#ffc24b" }}>
          <BrandIcon name="github" mono className="size-[42px]" />
          <span>
            <b className="figure block text-[92px] desk:text-[clamp(100px,9.2vw,128px)]"><StarCount /></b>
            <b className="mt-2 block text-[19px]">stars on GitHub</b>
          </span>
        </a>
        <div className="card span-8 justify-between gap-[26px] px-5 py-[22px] desk:p-[34px]">
          <ul className="grid grid-cols-5 gap-[9px] desk:grid-cols-10 desk:gap-3">
            {CONTRIBUTORS.slice(0, 20).map((person) => (
              <li key={person.login}>
                <a {...linkProps(person.url)} aria-label={`${person.name} on GitHub`} className="block">
                  <img src={asset(person.avatar)} alt="" loading="lazy" className="block aspect-square w-full rounded-full object-cover" />
                </a>
              </li>
            ))}
          </ul>
          <div>
            <h3 className="heading">{CONTRIBUTORS.length} people wrote it</h3>
            <p className="mt-1.5 text-[16.5px] text-body">Every line is open under Apache-2.0. Read it, change it, keep it.</p>
          </div>
        </div>
        <ul className="card span-7 justify-center px-5 py-3 desk:px-[34px] desk:py-[18px]">
          {PILOTS.map((pilot) => (
            <li key={pilot.who} className="border-b border-ink/[0.09] py-[15px] last:border-0 desk:py-[19px]">
              <b className="block text-[19px]">{pilot.who}</b>
              <span className="text-[16.5px] leading-snug text-body">{pilot.what}</span>
            </li>
          ))}
        </ul>
        <div className="card span-5 !flex-row items-center gap-[22px] px-[22px] py-[26px] desk:p-[34px]" style={{ background: "#bbd1ff" }}>
          <span aria-hidden className="relative w-24 flex-none desk:w-[150px]">
            <Character agent={0} />
            <svg viewBox="0 0 60 80" className="absolute -bottom-[22%] left-[34%] w-[36%]">
              <path d="M16 0h12l4 30H22zM44 0H32l-4 30h10z" fill="#4f3fd9" />
              <circle cx="30" cy="50" r="22" fill="#ffc24b" />
              <circle cx="30" cy="50" r="15" fill="#ffde93" />
              <path d="M30 38l3.7 7.7 8.4 1.1-6.2 5.8 1.6 8.3L30 56.9l-7.5 4 1.6-8.3-6.2-5.8 8.4-1.1z" fill="#101216" />
            </svg>
          </span>
          <span>
            <h3 className="heading">Innovation Award 2026</h3>
            <img src={asset("/logos/aaif.svg")} alt="From the Agentic AI Foundation" width={838} height={203} loading="lazy" className="mt-3.5 h-auto w-full max-w-[190px] desk:max-w-[230px]" />
          </span>
        </div>
      </div>
    </Section>
  );
}
