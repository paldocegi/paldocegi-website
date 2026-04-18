import type { WorksGridSection as WorksGridSectionType } from "@/content/site";
import WorkGridCard from "./WorkGridCard";

export default function WorksGridSection({ item }: { item: WorksGridSectionType }) {
  return (
    <section className="w-full border-t border-zinc-200 pt-14 md:pt-28">
      {/* TOP TEXT */}
      <div className="max-w-3xl">
        <h2 className="text-[32px] font-extrabold leading-[1.2] tracking-tight text-[#111827] md:text-4xl">
          {item.title}
        </h2>

        <p className="mt-5 whitespace-pre-line text-[15px] leading-[1.75] text-[#4B5563] md:mt-6 md:text-lg md:leading-relaxed">
          {item.description}
        </p>
      </div>

      {/* IMAGE GRID */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
        {item.items.map((work) => (
          <WorkGridCard key={work.key} item={work} />
        ))}
      </div>
    </section>
  );
}
