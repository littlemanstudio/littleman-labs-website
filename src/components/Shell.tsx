"use client";
import { usePathname } from "next/navigation";
import { LangProvider } from "./LangProvider";
import SmoothScroll from "./SmoothScroll";
import Nav from "./Nav";
import Footer from "./Footer";
import CookieConsent from "./CookieConsent";
import { inter } from "./landing/font";

/* The main landing page (/ and /en) is a self-contained white page with its own header and footer.
   Every other page keeps the dark shell. */
export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/en") {
    return (
      <LangProvider>
        <div className={inter.variable}>
          {children}
          <CookieConsent />
        </div>
      </LangProvider>
    );
  }
  return (
    <LangProvider>
      <SmoothScroll />
      <Nav />
      {children}
      <Footer />
      <CookieConsent />
    </LangProvider>
  );
}
