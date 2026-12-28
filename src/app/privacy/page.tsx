import PolicyDocument from "@/components/legal/PolicyDocument";
import { PRIVACY } from "@/content/policies";
import { SITE } from "@/content/site";

export const metadata = { title: `${PRIVACY.title} | ${SITE.brand.name}` };

export default function PrivacyPage() {
  return <PolicyDocument policy={PRIVACY} />;
}
