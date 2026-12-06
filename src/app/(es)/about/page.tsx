import { AboutPageBody } from "@/components/landing/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("about", "es");
export default function Page() {
  return <AboutPageBody lang="es" />;
}
