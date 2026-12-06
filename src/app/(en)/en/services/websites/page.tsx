import { ServiceBody } from "@/components/landing/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("websites", "en");
export default function Page() {
  return <ServiceBody lang="en" kind="websites" />;
}
