import { ContactPageBody } from "@/components/landing/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("contact", "es");
export default function Page() {
  return <ContactPageBody lang="es" />;
}
