import { WORKS } from "@/content/works";
import WorksSectionRenderer from "@/components/works/WorksSectionRenderer";

export default function WorksPage() {
  return (
    <main className="w-full bg-white">
      <section className="px-6 pt-16 md:pt-20 pb-4">
        <div className="mx-auto max-w-6xl">
          <p className="text-base font-semibold tracking-tight text-[#2563EB] md:text-lg">
            {WORKS.title}
          </p>
        </div>
      </section>
      {WORKS.sections.map((section, index) => (
        <WorksSectionRenderer key={section.id} section={section} isFirst={index === 0} />
      ))}
    </main>
  );
}
