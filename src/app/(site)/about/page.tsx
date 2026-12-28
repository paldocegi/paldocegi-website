import { ABOUT } from "@/content/about";
import AboutCeoSection from "@/components/about/AboutCeoSection";
import AboutHistorySection from "@/components/about/AboutHistorySection";
import AboutOrganizationSection from "@/components/about/AboutOrganizationSection";
import AboutCertificationSection from "@/components/about/AboutCertificationSection";
import AboutInfrastructureSection from "@/components/about/AboutInfrastructureSection";
import AboutStrengthsSection from "@/components/about/AboutStrengthsSection";

export default function AboutPage() {
  const ceo = ABOUT.sections.find((section) => section.key === "ceoMessage");
  const history = ABOUT.sections.find((section) => section.key === "history");
  const organization = ABOUT.sections.find((section) => section.key === "organization");
  const certifications = ABOUT.sections.find((section) => section.key === "certifications");
  const infrastructure = ABOUT.sections.find((section) => section.key === "infrastructure");
  const strengths = ABOUT.sections.find((s) => s.key === "strengths");

  return (
    <main className="w-full bg-white">
      {ceo && <AboutCeoSection item={ceo} />}
      {history && <AboutHistorySection item={history} />}
      {organization && <AboutOrganizationSection item={organization} />}
      {certifications && <AboutCertificationSection item={certifications} />}
      {infrastructure && <AboutInfrastructureSection item={infrastructure} />}
      {strengths && <AboutStrengthsSection item={strengths} />}
    </main>
  );
}
