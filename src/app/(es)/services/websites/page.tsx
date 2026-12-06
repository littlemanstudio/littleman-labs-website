import { ServiceBody } from "@/components/landing/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("websites", "es");
export default function Page() {
  return <ServiceBody lang="es" kind="websites" />;
}
