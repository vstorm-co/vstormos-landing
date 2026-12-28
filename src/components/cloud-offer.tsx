"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";

import { cloud } from "@/content";
import { asset } from "@/lib/site";

/** The paid plan, set apart from the other ways to run AgenticOS: price, a team-size estimate and payment. */
export function CloudOffer() {
  const [people, setPeople] = useState(10);
  const total = (people * cloud.seatPrice).toLocaleString("en-US");
  return (
    <div className="cloud-offer">
      <div className="cloud-offer-copy">
        <p className="cloud-offer-name">AgenticOS Cloud</p>
        <h3>
          {cloud.price} <span>per person a month</span>
        </h3>
        <p className="cloud-offer-lead">
          Your company’s own AgenticOS on a private server. We set it up and run it. You connect your own AI models.
        </p>
        <ul>
          {cloud.points.map((point) => (
            <li key={point}>
              <Check aria-hidden size={19} strokeWidth={2.6} />
              {point}
            </li>
          ))}
        </ul>
        <a className="cloud-offer-more" href={asset("/cloud/")}>
          See what’s included
        </a>
      </div>
      <div className="cloud-offer-buy">
        <img src={asset("/crew/server.webp")} alt="" width={960} height={826} loading="lazy" />
        <div className="cloud-offer-box">
          <label htmlFor="cloud-people">
            Team size <output htmlFor="cloud-people">{people === 1 ? "1 person" : `${people} people`}</output>
          </label>
          <input
            id="cloud-people"
            type="range"
            min={1}
            max={cloud.maxSeats}
            value={people}
            onChange={(event) => setPeople(Number(event.target.value))}
          />
          <p className="cloud-offer-total" aria-live="polite">
            <strong>${total}</strong> a month
          </p>
          <a className="cloud-offer-pay" href={cloud.checkout} target="_blank" rel="noreferrer">
            {cloud.pay} <ArrowRight aria-hidden size={19} />
          </a>
          <p className="cloud-offer-note">
            You confirm the team size at checkout. More than {cloud.maxSeats} people?{" "}
            <a href={cloud.contact} target="_blank" rel="noreferrer">
              Talk to us
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
