import { WorkPageBody } from "@/components/landing/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("work", "es");
export default function Page() {
  return <WorkPageBody lang="es" />;
}
