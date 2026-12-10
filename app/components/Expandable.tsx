"use client";

import { useId, useState } from "react";
import type { CSSProperties } from "react";

export default function Expandable({
  short,
  full,
  limit,
  listClassName,
  listStyle,
}: {
  short?: string[];
  full: string[];
  limit?: number;
  listClassName?: string;
  listStyle?: CSSProperties;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const y = { ...listStyle };

  const items = short ? (open ? full : short) : open ? full : full.slice(0, limit ?? full.length);
  const hidden = short ? 0 : full.length - (limit ?? full.length);
  const showButton = short ? true : hidden > 0;

  return (
    <div>
      <ul className={listClassName} style={y} id={id}>
        {items.map((s, i) => <li key={i}>{s}</li>)}
      </ul>
      {showButton && (
        <button
          type="button"
          className="more-btn"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(v => !v)}
        >
          {open ? "Show less" : short ? "Show more" : `Show more (+${hidden})`}
        </button>
      )}
    </div>
  );
}
