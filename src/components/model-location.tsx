"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { setups } from "@/content";
import { asset } from "@/lib/site";

export function ModelLocation() {
  const [local, setLocal] = useState(false);
  const choice = setups[local ? 1 : 0];
  return (
    <div className="model-route" data-local={local}>
      <div className="location-art" aria-hidden="true">
        {["hosted", "local"].map((art, i) => (
          <img
            key={art}
            data-selected={local === (i === 1)}
            src={asset("/crew/" + art + ".webp")}
            alt=""
            loading="lazy"
            decoding="async"
            width={1056}
            height={908}
          />
        ))}
      </div>
      <div className="location-copy">
        <a className="crew-kicker" href={asset("/product/")}>
          Open source · Apache 2.0 <ArrowUpRight size={17} aria-hidden />
        </a>
        <h2 id="location-title">
          Your servers. <span>Your choice of model.</span>
        </h2>
        <div className="scene-switch" role="group" aria-label="Model location">
          <button type="button" aria-pressed={!local} onClick={() => setLocal(false)}>
            Hosted
          </button>
          <button type="button" aria-pressed={local} onClick={() => setLocal(true)}>
            Fully local
          </button>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className="scene-in" key={choice.title}>
            <h3>{choice.title}</h3>
            <p>{choice.body}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
