import Image from "next/image";
import type { WorkSection, WorkBlock } from "@/content/works";
import WorksSplitTableBlock from "@/components/works/WorksSplitTableBlock";
import WorksMergedTableBlock from "@/components/works/WorksMergedTableBlock";
import WorksSimpleTableBlock from "@/components/works/WorksSimpleTableBlock";
import WorksAnchorTitle from "@/components/works/WorksAnchorTitle";

type MachineTableSection = Extract<WorkSection, { layoutType: "machine-table" }>;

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
    case "split-table":
      return <WorksSplitTableBlock key={block.title} block={block} />;
    case "merged-table":
      return <WorksMergedTableBlock key={block.title} block={block} />;
    case "simple-table":
      return <WorksSimpleTableBlock key={block.title} block={block} />;
    default:
      return null;
  }
}

export default function WorksMachineTableSection({
  section,
  isFirst,
}: {
  section: MachineTableSection;
  isFirst: boolean;
}) {
  return (
    <section
      className={[
        "w-full px-6 scroll-mt-24",
        isFirst ? "pt-0 pb-16 md:pb-24" : "pb-16 md:pb-24",
      ].join(" ")}
    >
      <div className="mx-auto max-w-6xl">
        {!isFirst && <div className="border-t border-black/10" />}

        <div className={isFirst ? "" : "pt-10 md:pt-14"}>
          <WorksAnchorTitle
            id={section.id}
            className="text-[26px] font-extrabold leading-[1.25] tracking-tight text-[#111827] md:text-[32px]"
          >
            {section.title}
          </WorksAnchorTitle>

          {section.images.length > 0 && (
            <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 md:gap-8">
              {section.images.map((src, idx) => (
                <WorkImageCard key={src} src={src} alt={`${section.title} 이미지 ${idx + 1}`} />
              ))}
            </div>
          )}

          <div className="mt-12 space-y-12 md:mt-16 md:space-y-16">
            {section.blocks.map((block) => renderBlock(block))}
          </div>
        </div>
      </div>
    </section>
  );
}
