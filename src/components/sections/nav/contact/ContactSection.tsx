import type { ContactSection as ContactSectionType } from "@/content/site";
import ContactCard from "./ContactCard";

export default function ContactSection({ item }: { item: ContactSectionType }) {
  return (
    <section className="w-full border-t border-zinc-200 pt-14 md:pt-28">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12">
        {item.items.map((contact) => (
          <ContactCard key={contact.key} item={contact} />
        ))}
      </div>
    </section>
  );
}
