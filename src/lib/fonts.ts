import { Bricolage_Grotesque, Instrument_Serif, Inter } from "next/font/google";

/* Inter for body and UI. Instrument Serif for headlines only, with the one emphasised word in italic navy.
   Same pairing logic as the Dr. Rosario dental site: a condensed display serif at large sizes over a quiet sans. */
const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

const bric = Bricolage_Grotesque({ variable: "--font-bric", subsets: ["latin"], display: "swap" });

export const fontClasses = `${serif.variable} ${sans.variable} ${bric.variable}`;
