export type Lang = "en" | "es";

/* Only the cookie banner and the legal pages still use this file. All landing copy lives in landing.ts. */
export const copy = {
  en: {
    cookie: {
      text: "We use Meta Pixel to understand which ads bring visitors to this site.",
      accept: "Accept",
      decline: "Decline",
      more: "Privacy policy",
    },
    legal: {
      updated: "In effect since August 8, 2026",
      privacyUpdated: "Updated November 30, 2026",
      privacyTitle: "Privacy policy",
      termsTitle: "Terms and conditions",
    },
  },
  es: {
    cookie: {
      text: "Usamos Meta Pixel para entender qué anuncios traen visitantes a este sitio.",
      accept: "Aceptar",
      decline: "Rechazar",
      more: "Política de privacidad",
    },
    legal: {
      updated: "Vigente desde el 8 de agosto de 2026",
      privacyUpdated: "Actualizada el 30 de noviembre de 2026",
      privacyTitle: "Política de privacidad",
      termsTitle: "Términos y condiciones",
    },
  },
};

export type Copy = (typeof copy)["en"];
