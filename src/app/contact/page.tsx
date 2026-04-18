// src/app/contact/page.tsx

import ContactInquirySection from "@/components/contact/ContactInquirySection";
import ContactLocationSection from "@/components/contact/ContactLocationSection";

export default function ContactPage() {
  return (
    <main>
      <ContactInquirySection />
      <ContactLocationSection />
    </main>
  );
}
