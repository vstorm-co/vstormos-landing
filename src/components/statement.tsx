import { asset } from "@/lib/site";
import { Reveal } from "@/components/ui";
import { pilots } from "@/content";

export function Statement() {
  return (
    <section id="pilots" className="pilots" aria-labelledby="pilots-title">
      <Reveal>
        <span className="crew-kicker">Company pilots</span>
        <h2 id="pilots-title">AgenticOS <span>in the field.</span></h2>
      </Reveal>
      <div className="pilot-places">
        {pilots.map(({sector, scene, body},i) => (
          <Reveal key={sector} delay={i*.08}>
            <article>
              <div className="pilot-model" aria-hidden="true">
                <img src={asset(`/crew/${scene}.webp`)} width={960} height={826} loading="lazy" decoding="async" alt=""/>
              </div>
              <div>
                <h3>{sector}</h3>
                <p>{body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
