import type { Metadata } from "next";
import { SITE, localize, toEn, type LangCode } from "./site";

export type PageKey = "home" | "privacy" | "terms";

export const PATH: Record<PageKey, string> = {
  home: "/",
  privacy: "/privacy",
  terms: "/terms",
};

/* The legal pages reuse the home share image. */
const OG: Record<PageKey, string> = { home: "home", privacy: "home", terms: "home" };

/* Titles 50-60 characters, descriptions 150-160, one voice per language. */
const META: Record<PageKey, Record<LangCode, { title: string; description: string }>> = {
  home: {
    es: { title: "Diseño web y anuncios en Ponce, Puerto Rico | Littleman Labs", description: "Sitio web bilingüe, anuncios en Meta y seguimiento a cada mensaje en un solo sistema. Ponce, Puerto Rico. Agende una llamada gratis de 20 minutos con Littleman Labs." },
    en: { title: "Web design and ads in Ponce, Puerto Rico | Littleman Labs", description: "A bilingual website, Meta ads and follow-up on every message as one system. Based in Ponce, Puerto Rico. Book a free 20-minute call with Littleman Labs." },
  },
  privacy: {
    es: { title: "Política de privacidad | Littleman Labs, Ponce, Puerto Rico", description: "Cómo Littleman Labs recopila, usa y protege su información de contacto, incluyendo el formulario para agendar, llamadas, WhatsApp y el uso de Meta Pixel." },
    en: { title: "Privacy policy | Littleman Labs, Ponce, Puerto Rico", description: "How Littleman Labs collects, uses and protects your contact information, including the booking form, calls, WhatsApp and the use of Meta Pixel on this site." },
  },
  terms: {
    es: { title: "Términos y condiciones | Littleman Labs, Ponce, Puerto Rico", description: "Las condiciones que rigen trabajar con Littleman Labs en Puerto Rico: precios, planes mensuales, cancelación, alcance del proyecto y propiedad de su sitio web." },
    en: { title: "Terms and conditions | Littleman Labs, Ponce, Puerto Rico", description: "The terms for working with Littleman Labs: pricing, the monthly plan, cancellation, project scope and ownership of your website. In effect since August 8, 2026." },
  },
};

/* Next replaces (not merges) a page's openGraph, so each page states its full set. hreflang comes from
   alternates.languages, and every page canonicalises to itself. */
export function pageMeta(key: PageKey, lang: LangCode): Metadata {
  const { title, description } = META[key][lang];
  const path = PATH[key];
  const self = localize(lang, path);
  const img = `/og/${lang === "en" ? "en-" : ""}${OG[key]}.jpg`;
  return {
    title,
    description,
    alternates: { canonical: self, languages: { es: path, en: toEn(path), "x-default": path } },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: lang === "en" ? "en_US" : "es_PR",
      alternateLocale: lang === "en" ? "es_PR" : "en_US",
      title,
      description,
      url: self,
      images: [{ url: img, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [img] },
  };
}

export const metaDescription = (key: PageKey, lang: LangCode) => META[key][lang].description;

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const baseMetadata = (lang: LangCode): Metadata => ({
  metadataBase: new URL(SITE.url),
  title: META.home[lang].title,
  description: META.home[lang].description,
});

/* Real content dates, updated by hand when a page's content changes (a build date would be a false signal). */
export const LASTMOD: Record<PageKey, string> = {
  home: "2026-11-30",
  privacy: "2026-11-30",
  terms: "2026-09-19",
};
