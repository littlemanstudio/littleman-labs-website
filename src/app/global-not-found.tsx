import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { fontClasses } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "404 | Littleman Labs",
  robots: { index: false, follow: true },
};

/* A single friendly page for every unmatched URL, written in both languages. */
export default function GlobalNotFound() {
  return (
    <html lang="es" className={fontClasses}>
      <body>
        <main className="nf">
          <Link className="brand" href="/">
            Littleman Labs
          </Link>
          <h1>Esta página no existe.</h1>
          <p className="nf-en">This page does not exist.</p>
          <p className="nf-links">
            <Link href="/">Inicio</Link>
            <Link href="/en">Home</Link>
          </p>
        </main>
      </body>
    </html>
  );
}
