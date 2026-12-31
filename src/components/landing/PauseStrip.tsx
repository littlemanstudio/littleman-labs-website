"use client";
import { useState } from "react";

/** Pauses the CSS animation of the strip it sits in. */
export function PauseStrip({ pause, play, className }: { pause: string; play: string; className: string }) {
  const [still, setStill] = useState(false);
  return (
    <button type="button" className={className} aria-label={still ? play : pause} onClick={(e) => { e.currentTarget.parentElement!.toggleAttribute("data-still", !still); setStill(!still); }}>
      <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d={still ? "M4 2l10 6-10 6z" : "M3 2h3.5v12H3zM9.5 2H13v12H9.5z"} /></svg>
    </button>
  );
}
