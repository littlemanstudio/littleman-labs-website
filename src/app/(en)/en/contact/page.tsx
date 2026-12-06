import { ContactPageBody } from "@/components/landing/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("contact", "en");
export default function Page() {
  return <ContactPageBody lang="en" />;
}
