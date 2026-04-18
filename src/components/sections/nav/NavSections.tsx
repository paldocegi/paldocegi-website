// src/components/sections/NavSections.tsx
import { SITE } from "@/content/site";
import NavSectionRenderer from "@/components/sections/nav/NavSectionRenderer";

export default function NavSections() {
  return (
    <section className="w-full px-6 pt-8 pb-20 md:pt-10 md:pb-28">
      <div className="mx-auto max-w-7xl rounded-[40px] bg-zinc-100/80 p-8 md:p-12 lg:p-16">
        <div className="flex flex-col gap-24 md:gap-32">
          {SITE.navSections.map((item) => (
            <NavSectionRenderer key={item.key} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}