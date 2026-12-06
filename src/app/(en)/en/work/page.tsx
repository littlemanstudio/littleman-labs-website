import { WorkPageBody } from "@/components/landing/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("work", "en");
export default function Page() {
  return <WorkPageBody lang="en" />;
}
