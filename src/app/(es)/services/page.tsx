import { ServicesBody } from "@/components/landing/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("services", "es");
export default function Page() {
  return <ServicesBody lang="es" />;
}
