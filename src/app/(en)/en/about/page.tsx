import { AboutPageBody } from "@/components/landing/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("about", "en");
export default function Page() {
  return <AboutPageBody lang="en" />;
}
