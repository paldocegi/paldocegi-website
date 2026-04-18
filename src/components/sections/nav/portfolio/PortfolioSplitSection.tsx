import Image from "next/image";
import type { PortfolioSplitSection as PortfolioSplitSectionType } from "@/content/site";
import CtaButton from "@/components/ui/CtaButton";

export default function PortfolioSplitSection({ item }: { item: PortfolioSplitSectionType }) {
  return (
    <section className="w-full border-t border-zinc-200 pt-20 md:pt-28">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
        {/* LEFT: IMAGE */}
        <div className="relative overflow-hidden rounded-[28px] border border-[#EEF2F7] bg-white shadow-[0_18px_40px_rgba(17,24,39,0.06)]">
          <div className="relative aspect-[1.12/1] w-full">
            <Image
              src={item.image}
              alt={item.title.replace(/\n/g, " ")}
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* RIGHT: TEXT */}
        <div className="max-w-2xl">
          {/* Title (공통 규칙 적용) */}
          <h2 className="whitespace-pre-line text-[32px] font-extrabold leading-[1.2] tracking-tight text-[#111827] md:text-4xl">
            {item.title}
          </h2>

          {/* Description (공통 규칙 적용) */}
          <p className="mt-6 whitespace-pre-line text-[15px] leading-[1.75] text-[#4B5563] md:text-lg md:leading-relaxed">
            {item.description}
          </p>

          {/* CTA */}
          <div className="mt-10">
            <CtaButton cta={item.cta} />
          </div>
        </div>
      </div>
    </section>
  );
}
