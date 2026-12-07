import type { LangCode } from "./site";

/* Copy and project list for the gallery home. Spanish uses "usted".
   Every project here is a real site; `preview` marks a proposal the business has not bought. */
export const gallery = {
  es: {
    loaderCmd: "cargar trabajo --sitios 4",
    loaderLine: "Bienvenido a Littleman Labs",
    heroSub: "Sitio web, anuncios en Meta y seguimiento a cada llamada y mensaje.",
    explore: "Ver proyectos",
    count: "4 sitios",
    reelLabel: "Capturas de sitios hechos por Littleman Labs",
    marquee: ["Sitios web", "Anuncios en Meta", "CRM", "Seguimiento por WhatsApp", "Sitios bilingües", "Tiendas en línea", "Ponce, Puerto Rico"],
    aboutHead: "Conozca a Allan.",
    passage: ["Usted nos cuenta", "Armamos el sitio", "Lo publicamos"],
    foldersEyebrow: "Proyectos 2026",
    foldersHead: "Sitios que hemos hecho",
    foldersHint: "Cada carpeta abre el sitio real en otra pestaña.",
    preview: "Vista previa",
    live: "En línea",
    contactEyebrow: "Contacto",
    contactHead: "Cuéntenos qué le falta a su negocio.",
  },
  en: {
    loaderCmd: "load work --sites 4",
    loaderLine: "Welcome to Littleman Labs",
    heroSub: "A website, Meta ads and follow-up on every call and message.",
    explore: "See projects",
    count: "4 sites",
    reelLabel: "Screenshots of sites built by Littleman Labs",
    marquee: ["Websites", "Meta ads", "CRM", "WhatsApp follow-up", "Bilingual sites", "Online stores", "Ponce, Puerto Rico"],
    aboutHead: "Meet Allan.",
    passage: ["You tell us", "We build it", "We publish it"],
    foldersEyebrow: "Projects 2026",
    foldersHead: "Sites we have built",
    foldersHint: "Each folder opens the real site in a new tab.",
    preview: "Preview",
    live: "Live",
    contactEyebrow: "Contact",
    contactHead: "Tell us what your business is missing.",
  },
} as const;

export type GalleryCopy = (typeof gallery)[LangCode];

const s = (k: string, i: number) => `/work/g/${k}${i}.webp`;

export const PROJECTS = [
  { key: "agave", name: "AGAVE Landscaping", host: "agavelandscapingpr.com", es: "Diseño de jardines en Ponce", en: "Garden design in Ponce", preview: false },
  { key: "xstatic", name: "Xstatic Fit", host: "xstaticfit.com", es: "Tienda de equipo de entrenamiento", en: "Training gear store", preview: false },
  { key: "dental", name: "Dentista Juana Díaz", host: "dentistajuanadiaz.com", es: "Oficina dental bilingüe", en: "Bilingual dental office", preview: false },
  { key: "rosario", name: "Dr. Juan R. Rosario", host: "drjuanrosario.com", es: "Sitio personal", en: "Personal site", preview: false },
].map((p) => ({ ...p, shots: [s(p.key, 0), s(p.key, 1), s(p.key, 2)] }));

/* order for the curved reel: never two shots of the same site side by side */
export const REEL = [0, 1].flatMap((i) => PROJECTS.map((p) => p.shots[i]));
export const FLOAT_A = PROJECTS.flatMap((p) => [p.shots[0], p.shots[1]]);
export const FLOAT_B = PROJECTS.flatMap((p) => [p.shots[2], p.shots[1]]);
