import Image from "next/image";
import type { WorkSection, WorkBlock } from "@/content/works";
import WorksListBlock from "@/components/works/WorksListBlock";
import WorksAnchorTitle from "@/components/works/WorksAnchorTitle";

type EquipmentListSection = Extract<WorkSection, { layoutType: "equipment-list" }>;

function WorkImageCard({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
      <div className="relative aspect-[4/3] w-full">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </div>
  );
}

function renderBlock(block: WorkBlock) {
  switch (block.type) {
    case "list":
      return <WorksListBlock key={block.items.join("-")} block={block} />;
    default:
      return null;
  }
}

export default function WorksEquipmentListSection({
  section,
  isFirst,
}: {
  section: EquipmentListSection;
  isFirst: boolean;
}) {
  return (
    <section
      className={[
        "w-full px-4 scroll-mt-24 md:px-6",
        isFirst ? "pt-0 pb-12 md:pb-24" : "pb-12 md:pb-24",
      ].join(" ")}
    >
      <div className="mx-auto max-w-6xl">
        {!isFirst && <div className="border-t border-black/10" />}

        <div className={isFirst ? "" : "pt-6 md:pt-14"}>
          <WorksAnchorTitle
            id={section.id}
            className="text-[20px] font-extrabold leading-[1.3] tracking-tight text-[#111827] md:text-[32px] md:leading-[1.25]"
          >
            {section.title}
          </WorksAnchorTitle>

          {/* ✅ 이미지 */}
          {section.images.length > 0 && (
            <div
              className={[
                "mt-6 md:mt-12",
                section.images.length === 1
                  ? "flex justify-center"
                  : "grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8",
              ].join(" ")}
            >
              {section.images.map((src, idx) => (
                <div
                  key={src}
                  className={section.images.length === 1 ? "w-full max-w-[720px]" : ""}
                >
                  <WorkImageCard src={src} alt={`${section.title} 이미지 ${idx + 1}`} />
                </div>
              ))}
            </div>
          )}

          {/* ✅ block spacing */}
          <div className="mt-8 space-y-8 md:mt-16 md:space-y-16">
            {section.blocks.map((block) => renderBlock(block))}
          </div>
        </div>
      </div>
    </section>
  );
}
