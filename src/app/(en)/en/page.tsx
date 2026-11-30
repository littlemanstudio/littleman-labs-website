import type { Viewport } from "next";
import { HomeBody } from "@/components/PageBodies";
import { pageMeta } from "@/lib/seo";

/* The white landing page: light browser chrome on phones instead of the site-wide dark teal. */
export const viewport: Viewport = { themeColor: "#ffffff" };
export const metadata = pageMeta("home", "en");
export default function Page() {
  return <HomeBody lang="en" />;
}
