import { ServicesBody } from "@/components/landing/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("services", "en");
export default function Page() {
  return <ServicesBody lang="en" />;
}
