/** The faces of a box that can be seen: top, left wall, right wall. */
export type Tones = readonly [string, string, string];

export interface Point {
  x: number;
  y: number;
}

/** A floor seen from above one corner. Positions are in tiles along the two walls, heights in pixels. */
export interface Floor {
  spot: (x: number, y: number, z?: number) => Point;
  /** A closed outline through the given positions, as path data. */
  shape: (...corners: readonly (readonly [number, number, number?])[]) => string;
}

export function makeFloor(origin: Point, half: number): Floor {
  const spot = (x: number, y: number, z = 0): Point => ({ x: origin.x + (x - y) * half, y: origin.y + ((x + y) * half) / 2 - z });
  return {
    spot,
    shape: (...corners) =>
      `M${corners
        .map(([x, y, z]) => {
          const point = spot(x, y, z);
          return `${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
        })
        .join("L")}Z`,
  };
}

export function Box({ floor, x, y, z = 0, w, d, h, tones }: { floor: Floor; x: number; y: number; z?: number; w: number; d: number; h: number; tones: Tones }) {
  const [top, left, right] = tones;
  const roof = z + h;
  return (
    <>
      <path d={floor.shape([x, y + d, roof], [x + w, y + d, roof], [x + w, y + d, z], [x, y + d, z])} fill={left} />
      <path d={floor.shape([x + w, y, roof], [x + w, y + d, roof], [x + w, y + d, z], [x + w, y, z])} fill={right} />
      <path d={floor.shape([x, y, roof], [x + w, y, roof], [x + w, y + d, roof], [x, y + d, roof])} fill={top} />
    </>
  );
}
