import { Inter } from "next/font/google";

/* Sans for the white landing page only (the dark pages keep Montserrat). The class that defines the variable is put
   on a wrapper around both the page and the cookie banner, so both use the same face. */
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
