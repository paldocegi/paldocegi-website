import PolicyDocument from "@/components/legal/PolicyDocument";
import { TERMS } from "@/content/policies";
import { SITE } from "@/content/site";

export const metadata = { title: `${TERMS.title} | ${SITE.brand.name}` };

export default function TermsPage() {
  return <PolicyDocument policy={TERMS} />;
}
