import { asset } from "@/lib/site";

export interface Pointer {
  x: number;
  y: number;
}

export interface Rect extends Pointer {
  w: number;
  h: number;
}

/** What a scene and the page tell each other. A scene fills in the functions, the page the values and callbacks. */
export interface SceneLink {
  narrow?: boolean;
  /** How far the visitor has scrolled through the scene, 0 to 1. */
  progress?: number;
  auto?: boolean;
  count?: number;
  limit?: number;
  onPeople?: (people: number) => void;
  poke?: (pointer: Pointer, time: number) => void;
  set?: (people: number) => void;
  setLimit?: (limit: number) => void;
  /** Paragraphs a backdrop fades out behind. */
  texts?: () => readonly Rect[];
}

export interface Playing {
  stop: () => void;
  paused: boolean;
}

type Frame = (context: CanvasRenderingContext2D, state: unknown) => void;

/** A drawing of 1280 by 760, cropped by the page. */
interface FixedScene {
  still: number;
  make: (this: SceneLink) => Frame;
}

/** A drawing that lays itself out for the box it gets. */
interface FluidScene {
  still: number;
  soft?: number;
  make: (box: unknown) => { frame: Frame };
}

export type FixedName = "headline" | "orbit" | "crowd" | "office" | "eye" | "seats" | "plane" | "pocket" | "balloon" | "letters";
export type FluidName = "dots" | "plugs" | "rocket" | "jar" | "island" | "eye-tall";

declare global {
  interface Window {
    /** Filled in by `public/scenes/kit.js`. */
    AOS?: { play: (canvas: HTMLCanvasElement, frame: Frame, options: { still: number; click: (pointer: Pointer, time: number) => void }) => Playing };
    SCENES?: Partial<Record<FixedName, FixedScene> & Record<FluidName, FluidScene>>;
    playFluid?: (canvas: HTMLCanvasElement, scene: FluidScene, link: SceneLink, options: { target?: HTMLElement }) => Playing;
  }
}

const scripts = new Map<string, Promise<void>>();

function script(name: string): Promise<void> {
  const known = scripts.get(name);
  if (known !== undefined) return known;
  const loading = new Promise<void>((resolve, reject) => {
    const element = document.createElement("script");
    element.src = asset(`/scenes/${name}.js`);
    element.onload = () => resolve();
    element.onerror = () => reject(new Error(`The scene "${name}" did not load`));
    document.head.append(element);
  });
  scripts.set(name, loading);
  return loading;
}

/** The scene's code, after the drawing kit it stands on. The kit measures text, so the fonts come first. */
async function load(name: string): Promise<void> {
  await Promise.all([document.fonts.ready, script("kit")]);
  await script(name);
}

export async function playFixed(name: FixedName, canvas: HTMLCanvasElement, link: SceneLink): Promise<Playing> {
  await load(name);
  const scene = window.SCENES?.[name];
  if (scene === undefined || window.AOS === undefined) throw new Error(`The scene "${name}" is missing`);
  return window.AOS.play(canvas, scene.make.call(link), { still: scene.still, click: (pointer, time) => link.poke?.(pointer, time) });
}

export async function playFluid(name: FluidName, canvas: HTMLCanvasElement, link: SceneLink, target?: HTMLElement): Promise<Playing> {
  await load(name);
  const scene = window.SCENES?.[name];
  if (scene === undefined || window.playFluid === undefined) throw new Error(`The scene "${name}" is missing`);
  return window.playFluid(canvas, scene, link, { target });
}
