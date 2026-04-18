import Image from "next/image";
import type { AboutSection } from "@/content/about";

type InfrastructureSection = Extract<AboutSection, { key: "infrastructure" }>;

export default function AboutInfrastructureSection({ item }: { item: InfrastructureSection }) {
  return (
    <section className="w-full px-6 pb-16 md:pb-24">
      <div className="mx-auto max-w-6xl">
        <div className="border-t border-black/10 pt-16 md:pt-20">
          <p className="text-base font-semibold tracking-tight text-[#2563EB] md:text-lg">
            {item.title}
          </p>

          {/* 모바일만 조금 더 크게, PC는 그대로 */}
          <div className="mt-6 md:mt-10 max-w-[360px] md:max-w-5xl">
            <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl md:aspect-[16/9]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 1200px"
              />
            </div>
          </div>

          {/* 모바일만 조정, md는 유지 */}
          <p className="mt-7 text-[14px] font-semibold leading-[1.8] tracking-[-0.01em] text-[#111827] md:mt-10 md:max-w-none md:text-[18px]">
            “{item.headline}”
          </p>

          {/* about.ts 줄바꿈 반영 */}
          <p className="mt-4 max-w-[340px] whitespace-pre-line text-[14px] leading-[1.95] tracking-[-0.01em] text-[#374151] md:max-w-5xl md:text-[16px]">
            {item.description}
          </p>
        </div>
      </div>
    </section>
  );
}
