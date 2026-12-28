/** A small two-dimensional physics world: round bodies that fall, pile up and can be thrown. No DOM in here. */

export interface Ball {
  readonly radius: number;
  x: number;
  y: number;
  /** Tilt in radians, for drawing. */
  tilt: number;
  vx: number;
  vy: number;
  lastX: number;
  lastY: number;
}

export interface Pit {
  width: number;
  height: number;
  readonly balls: readonly Ball[];
  /** The ball under the visitor's finger. It follows the pointer and pushes the others. */
  held: Ball | null;
}

const GRAVITY = 0.55;
const PASSES = 5;

const fraction = (value: number) => value - Math.floor(value);
const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));

/** Balls start above the pit, spread over its width, so they arrive one after another. */
export function createPit(width: number, height: number, radii: readonly number[]): Pit {
  const balls = radii.map((radius, index) => {
    const x = radius + (width - 2 * radius) * fraction(index * 0.618 + 0.07);
    const y = -radius - (index * height) / 7;
    return { radius, x, y, tilt: 0, vx: (((index * 37) % 9) - 4) * 0.3, vy: 0, lastX: x, lastY: y };
  });
  return { width, height, balls, held: null };
}

function separate(a: Ball, b: Ball, pit: Pit, bounce: boolean): void {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const reach = a.radius + b.radius;
  const squared = dx * dx + dy * dy;
  if (squared >= reach * reach) return;

  const distance = Math.sqrt(squared) || 0.01;
  const nx = dx / distance;
  const ny = dy / distance;
  const overlap = (reach - distance) / 2;
  if (a !== pit.held) {
    a.x -= nx * overlap;
    a.y -= ny * overlap;
  }
  if (b !== pit.held) {
    b.x += nx * overlap;
    b.y += ny * overlap;
  }

  const approach = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
  if (!bounce || approach >= 0) return;
  const push = approach * 0.62;
  a.vx += nx * push;
  a.vy += ny * push;
  b.vx -= nx * push;
  b.vy -= ny * push;
}

function keepInside(ball: Ball, pit: Pit): void {
  if (ball.x < ball.radius) {
    ball.x = ball.radius;
    ball.vx = Math.abs(ball.vx) * 0.5;
  } else if (ball.x > pit.width - ball.radius) {
    ball.x = pit.width - ball.radius;
    ball.vx = -Math.abs(ball.vx) * 0.5;
  }
  if (ball.y > pit.height - ball.radius) {
    ball.y = pit.height - ball.radius;
    if (ball.vy > 0) ball.vy = ball.vy > 2 ? -ball.vy * 0.35 : 0;
    ball.vx *= 0.94;
  }
}

/** Moves the world by one frame and returns how far the fastest ball travelled. */
export function step(pit: Pit): number {
  const { balls } = pit;
  for (const ball of balls) {
    if (ball === pit.held) continue;
    ball.vy = (ball.vy + GRAVITY) * 0.995;
    ball.vx *= 0.99;
    ball.x += ball.vx;
    ball.y += ball.vy;
  }

  for (let pass = 0; pass < PASSES; pass++) {
    balls.forEach((a, index) => {
      for (const b of balls.slice(index + 1)) separate(a, b, pit, pass === 0);
    });
    for (const ball of balls) keepInside(ball, pit);
  }

  let fastest = 0;
  for (const ball of balls) {
    const travelled = Math.hypot(ball.x - ball.lastX, ball.y - ball.lastY);
    if (travelled < 0.35) {
      ball.vx *= 0.6;
      ball.vy *= 0.6;
    }
    ball.tilt += (clamp(ball.vx * 0.08, -0.42, 0.42) - ball.tilt) * 0.12;
    ball.lastX = ball.x;
    ball.lastY = ball.y;
    fastest = Math.max(fastest, travelled);
  }
  return fastest;
}

export function drag(pit: Pit, ball: Ball, x: number, y: number): void {
  ball.x = x;
  ball.y = Math.min(pit.height - ball.radius, y);
  ball.vx = 0;
  ball.vy = 0;
}

export function release(ball: Ball, vx: number, vy: number): void {
  ball.vx = clamp(vx, -22, 22);
  ball.vy = clamp(vy, -26, 22);
}

/** A tap makes a ball jump towards the middle. */
export function hop(pit: Pit, ball: Ball): void {
  ball.vx = ball.x < pit.width / 2 ? 2.5 : -2.5;
  ball.vy = -Math.min(17, pit.height / 26);
}
