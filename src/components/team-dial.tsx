"use client";

import { useRef } from "react";

type Drag = { id: number; x: number; y: number; start: number; last: number };

/** A single detent per 30 CSS pixels. A short press still works as a normal Next button. */
export function TeamDial({
  index,
  count,
  onSelect,
}: {
  index: number;
  count: number;
  onSelect: (index: number) => void;
}) {
  const grip = useRef<Drag | null>(null);
  const dragged = useRef(false);
  return (
    <button
      type="button"
      className="workbench-dial"
      aria-label="Next agent"
      title="Click or drag to change agents"
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        grip.current = { id: event.pointerId, x: event.clientX, y: event.clientY, start: index, last: index };
        dragged.current = false;
      }}
      onPointerMove={(event) => {
        const drag = grip.current;
        if (!drag || drag.id !== event.pointerId) return;
        const x = event.clientX - drag.x,
          y = drag.y - event.clientY;
        const offset = Math.abs(x) >= Math.abs(y) ? x : y;
        const next = Math.min(count - 1, Math.max(0, drag.start + Math.round(offset / 30)));
        if (Math.abs(offset) > 10) dragged.current = true;
        if (next === drag.last) return;
        drag.last = next;
        onSelect(next);
      }}
      onLostPointerCapture={() => {
        grip.current = null;
      }}
      onClick={(event) => {
        if (!event.detail || !dragged.current) onSelect((index + 1) % count);
        dragged.current = false;
      }}
    >
      <span style={{ rotate: (index - (count - 1) / 2) * 55 + "deg" }} />
    </button>
  );
}
