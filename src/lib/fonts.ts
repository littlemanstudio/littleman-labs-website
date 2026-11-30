import { EB_Garamond, Inter } from "next/font/google";

/* Inter for everything, EB Garamond italic only for the one emphasised word in each headline. */
const serif = EB_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const fontClasses = `${serif.variable} ${sans.variable}`;
