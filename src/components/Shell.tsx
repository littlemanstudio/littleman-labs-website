"use client";
import { LangProvider } from "./LangProvider";
import CookieConsent from "./CookieConsent";

/* The site is one landing page plus the two legal pages, so the shell is only the language context and the cookie choice. */
export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <LangProvider>
      {children}
      <CookieConsent />
    </LangProvider>
  );
}
