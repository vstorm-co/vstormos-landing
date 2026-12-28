"use client";

import { useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";

import { Readout } from "@/components/folders/folder-parts";
import type { StageProps } from "@/components/folders/folder-stack";
import { Character } from "@/components/shared/character";
import { LAND_FIRST_LATITUDE, LAND_ROWS, LAND_STEP } from "@/lib/land-dots.generated";
import { useAutoplay } from "@/lib/use-autoplay";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Vector = readonly [number, number, number];

const RADIANS = Math.PI / 180;

function vector(lat: number, lon: number): Vector {
  const ring = Math.cos(lat * RADIANS);
  return [ring * Math.sin(lon * RADIANS), Math.sin(lat * RADIANS), ring * Math.cos(lon * RADIANS)];
}

const LAND: readonly Vector[] = LAND_ROWS.flatMap((row, index) => {
  const lat = LAND_FIRST_LATITUDE + index * LAND_STEP;
  return [...row].flatMap((dot, at) => (dot === "1" ? [vector(lat, -180 + ((at + 0.5) * 360) / row.length)] : []));
});

/** A sample shop that ships from Warsaw. */
const HOME = vector(52.2, 21);
const CITIES = [
  { name: "New York", lat: 40.7, lon: -74, orders: 212 },
  { name: "Mumbai", lat: 19.1, lon: 72.9, orders: 131 },
  { name: "Tokyo", lat: 35.7, lon: 139.7, orders: 164 },
  { name: "Lagos", lat: 6.5, lon: 3.4, orders: 97 },
] as const;
const MOST = Math.max(...CITIES.map((city) => city.orders));
const PLACES = CITIES.map((city) => ({ ...city, at: vector(city.lat, city.lon), height: 0.08 + (city.orders / MOST) * 0.2 }));

const ARC_STEPS = 48;

/** The way from the shop to a city, lifted off the ground in the middle. */
const ARCS = PLACES.map((place) => {
  const angle = Math.acos(HOME[0] * place.at[0] + HOME[1] * place.at[1] + HOME[2] * place.at[2]);
  return Array.from({ length: ARC_STEPS + 1 }, (_, step): Vector => {
    const t = step / ARC_STEPS;
    const a = Math.sin((1 - t) * angle) / Math.sin(angle);
    const b = Math.sin(t * angle) / Math.sin(angle);
    const lift = 1 + Math.sin(t * Math.PI) * (0.08 + angle * 0.13) + t * place.height;
    return [(HOME[0] * a + place.at[0] * b) * lift, (HOME[1] * a + place.at[1] * b) * lift, (HOME[2] * a + place.at[2] * b) * lift];
  });
});

/** The picked city sits a little above the middle of the picture. */
const LOOK_BELOW = 24;

interface View {
  lat: number;
  lon: number;
}

function lookAt(city: number): View {
  const place = PLACES[city] ?? PLACES[0];
  return place === undefined ? { lat: 0, lon: 0 } : { lat: place.lat - LOOK_BELOW, lon: place.lon };
}

function draw(canvas: HTMLCanvasElement, rider: HTMLElement, view: View, picked: number, seconds: number): void {
  const context = canvas.getContext("2d");
  const { clientWidth: width, clientHeight: height } = canvas;
  if (context === null || width === 0) return;
  const ratio = Math.min(window.devicePixelRatio, 2);
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);

  const radius = Math.min(width * 0.43, height * 0.72);
  const centre = { x: width / 2, y: height * 0.26 + radius };
  const [sinLon, cosLon, sinLat, cosLat] = [Math.sin(view.lon * RADIANS), Math.cos(view.lon * RADIANS), Math.sin(view.lat * RADIANS), Math.cos(view.lat * RADIANS)];
  const project = ([x, y, z]: Vector, scale = 1) => {
    const across = x * cosLon - z * sinLon;
    const forward = x * sinLon + z * cosLon;
    return { x: centre.x + across * radius * scale, y: centre.y - (y * cosLat - forward * sinLat) * radius * scale, depth: (y * sinLat + forward * cosLat) * scale };
  };

  context.fillStyle = "#eaf0ff";
  context.beginPath();
  context.arc(centre.x, centre.y, radius, 0, 2 * Math.PI);
  context.fill();

  const dot = Math.max(1.25, radius * 0.0125);
  for (const [colour, from, to] of [["#c3d3fb", 0, 0.42], ["#8fabf5", 0.42, 2]] as const) {
    context.fillStyle = colour;
    context.beginPath();
    for (const point of LAND) {
      const at = project(point);
      if (at.depth <= from || at.depth > to || at.y > height + dot) continue;
      context.moveTo(at.x + dot, at.y);
      context.arc(at.x, at.y, dot, 0, 2 * Math.PI);
    }
    context.fill();
  }

  const hidden = (at: { x: number; y: number; depth: number }) => at.depth < 0 && Math.hypot(at.x - centre.x, at.y - centre.y) < radius;
  context.lineCap = "round";
  ARCS.forEach((arc, index) => {
    const on = index === picked;
    const place = PLACES[index];
    if (!on && (place === undefined || project(place.at).depth < 0.2)) return;
    context.strokeStyle = on ? "#4f3fd9" : "rgb(79 63 217 / 0.28)";
    context.lineWidth = on ? 3.5 : 2;
    context.beginPath();
    let drawing = false;
    for (const point of arc) {
      const at = project(point);
      if (hidden(at)) drawing = false;
      else if (drawing) context.lineTo(at.x, at.y);
      else {
        context.moveTo(at.x, at.y);
        drawing = true;
      }
    }
    context.stroke();
    if (!on) return;
    for (const offset of [0, 0.34, 0.67]) {
      const parcel = arc[Math.round(((seconds * 0.42 + offset) % 1) * ARC_STEPS)];
      if (parcel === undefined) continue;
      const at = project(parcel);
      if (hidden(at)) continue;
      context.fillStyle = "#ffb52e";
      context.beginPath();
      context.arc(at.x, at.y, 5.5, 0, 2 * Math.PI);
      context.fill();
    }
  });

  PLACES.forEach((place, index) => {
    const foot = project(place.at);
    const head = project(place.at, 1 + place.height);
    if (index === picked) {
      rider.style.transform = `translate(${head.x}px, ${head.y}px) translate(-50%, -88%)`;
      rider.style.opacity = foot.depth > 0.05 ? "1" : "0";
    }
    if (foot.depth < 0.2) return;
    context.strokeStyle = index === picked ? "#ffb52e" : "#6456e2";
    context.lineWidth = Math.max(6, radius * 0.05);
    context.beginPath();
    context.moveTo(foot.x, foot.y);
    context.lineTo(head.x, head.y);
    context.stroke();
  });

  const home = project(HOME);
  if (home.depth > 0) {
    context.fillStyle = "#101216";
    context.beginPath();
    context.arc(home.x, home.y, Math.max(4, radius * 0.028), 0, 2 * Math.PI);
    context.fill();
  }
}

/** Turns the globe to the picked city, and with a finger or the mouse. Draws only while it is on screen. */
function useGlobe(canvas: RefObject<HTMLCanvasElement | null>, rider: RefObject<HTMLElement | null>, picked: number, running: boolean) {
  const reduced = useReducedMotion();
  const view = useRef<View>({ lat: 6, lon: -30 });
  const target = useRef<View>(lookAt(picked));
  const drag = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    target.current = lookAt(picked);
  }, [picked]);

  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const step = (now: number) => {
      const passed = Math.min(0.05, (now - last) / 1000);
      last = now;
      const { current } = view;
      const share = reduced ? 1 : 1 - Math.exp(-passed * (drag.current ? 18 : 3.4));
      const turn = ((((target.current.lon - current.lon + 180) % 360) + 360) % 360) - 180;
      current.lon += turn * share;
      current.lat += (target.current.lat - current.lat) * share;
      if (canvas.current && rider.current) draw(canvas.current, rider.current, current, picked, reduced ? 0 : now / 1000);
      if (running || drag.current) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [canvas, picked, reduced, rider, running]);

  return {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = { x: event.clientX, y: event.clientY };
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (drag.current === null) return;
      const perPixel = 150 / event.currentTarget.clientWidth;
      target.current = {
        lon: target.current.lon - (event.clientX - drag.current.x) * perPixel,
        lat: Math.max(-65, Math.min(65, target.current.lat + (event.clientY - drag.current.y) * perPixel)),
      };
      drag.current = { x: event.clientX, y: event.clientY };
    },
    onPointerUp: () => {
      drag.current = null;
    },
    onPointerCancel: () => {
      drag.current = null;
    },
  };
}

/** Where a shop's orders go: a globe that turns to each city and can be turned by hand. */
export function OrdersGlobe({ running }: StageProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const rider = useRef<HTMLSpanElement>(null);
  const [current, choose] = useAutoplay({ count: PLACES.length, every: 2900, running });
  const globe = useGlobe(canvas, rider, current, running);
  const place = PLACES[current] ?? PLACES[0];

  return (
    <div className="flex min-h-0 flex-1 flex-col p-3.5 desk:p-7 desk:pt-6">
      <Readout>
        {place?.name}. <span className="text-iris">{place?.orders} orders this month.</span>
      </Readout>
      <div
        {...globe}
        onPointerDown={(event) => {
          choose(current);
          globe.onPointerDown(event);
        }}
        className="relative -mx-3.5 min-h-0 flex-1 cursor-grab touch-pan-y overflow-hidden active:cursor-grabbing desk:-mx-7"
      >
        <canvas ref={canvas} role="img" aria-label="A globe with the cities this month’s orders go to" className="absolute inset-0 size-full" />
        <span ref={rider} aria-hidden className="pointer-events-none absolute left-0 top-0 w-[44px] transition-opacity duration-200 desk:w-[62px]">
          <Character agent={3} />
        </span>
      </div>
      <div role="group" aria-label="City" className="relative grid grid-cols-4 gap-1.5 pt-2">
        {PLACES.map((item, index) => (
          <button key={item.name} type="button" aria-pressed={index === current} onClick={() => choose(index)} className="min-h-11 rounded-[14px] bg-key text-[14px] font-semibold tracking-[-0.02em] transition-colors aria-pressed:bg-ink aria-pressed:text-white max-[360px]:text-[12.5px] desk:text-[15px]">
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
