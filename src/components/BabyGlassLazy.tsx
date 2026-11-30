"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { preload } from "react-dom";

const load = () => import("./BabyGlass");
const BabyGlass = dynamic(load, { ssr: false });

/* Begin fetching the three.js chunk the moment this module reaches the browser, in parallel with hydration. */
if (typeof window !== "undefined") {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (!conn?.saveData) void load();
}

/* The 3D statue starts loading as early as possible (chunk, model and photo are also preloaded in the page head).
   It is skipped for visitors who asked to save data or are on a very slow connection. */
export default function BabyGlassLazy({ page = false }: { page?: boolean }) {
  /* Only the pages that show the statue ask the browser for its model and photo; the white landing page never does. */
  preload("/models/crystal.glb", { as: "fetch", crossOrigin: "anonymous" });
  /* three.js loads this texture with crossOrigin "anonymous"; the preload must match or the browser downloads it twice. */
  preload("/models/crystal-front.webp", { as: "image", crossOrigin: "anonymous" });
  const [go, setGo] = useState(false);
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "")) return;
    const t = setTimeout(() => setGo(true), 0);
    return () => clearTimeout(t);
  }, []);
  return go ? <BabyGlass page={page} /> : null;
}
