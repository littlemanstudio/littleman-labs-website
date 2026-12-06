import type { LangCode } from "./site";

/* Sharp captures of the live client sites, taken at 2x: desktop first screen, a second screen, and the phone view.
   Re-take them when a client site changes (see public/work). */
export type ShotKey = "xstatic" | "agave" | "dental" | "rosario";

export const SHOTS: Record<ShotKey, { name: { es: string; en: string }; host: string; hero: string; mid?: string; phone: string }> = {
  xstatic: { name: { es: "Xstatic Fit", en: "Xstatic Fit" }, host: "xstaticfit.com", hero: "/work/xstatic-hero.webp", mid: "/work/xstatic-mid-2.webp", phone: "/work/xstatic-phone.webp" },
  agave: { name: { es: "AGAVE Landscaping PR", en: "AGAVE Landscaping PR" }, host: "agavelandscapingpr.com", hero: "/work/agave-hero.webp", mid: "/work/agave-mid.webp", phone: "/work/agave-phone.webp" },
  dental: { name: { es: "Dr. Rosario, oficina dental", en: "Dr. Rosario, dental office" }, host: "dentistajuanadiaz.com", hero: "/work/dental-hero.webp", mid: "/work/dental-mid-2.webp", phone: "/work/dental-phone.webp" },
  rosario: { name: { es: "Dr. Juan R. Rosario", en: "Dr. Juan R. Rosario" }, host: "drjuanrosario.com", hero: "/work/rosario-hero-2.webp", phone: "/work/rosario-phone-2.webp" },
};

export const SHOT_KEYS: ShotKey[] = ["xstatic", "agave", "dental", "rosario"];

export const shotAlt = (lang: LangCode, k: ShotKey, kind: "hero" | "mid" | "phone") => {
  const n = SHOTS[k].name[lang];
  if (lang === "en") return kind === "phone" ? `${n} on a phone` : kind === "mid" ? `${n}, a second screen of the site` : `${n}, home page on a computer`;
  return kind === "phone" ? `${n} en un teléfono` : kind === "mid" ? `${n}, segunda pantalla del sitio` : `${n}, página principal en computadora`;
};
