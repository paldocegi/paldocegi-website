import type { AboutSection } from "@/content/about";

type StrengthsSection = Extract<AboutSection, { key: "strengths" }>;

export default function AboutStrengthsSection({ item }: { item: StrengthsSection }) {
  return (
    <section className="w-full px-6">
      <div className="mx-auto max-w-6xl">
        <div className="border-t border-black/10 pt-16 md:pt-20">
          <p className="text-base font-semibold tracking-tight text-[#2563EB] md:text-lg">
            {item.title}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:gap-5">
            {item.items.map((block) => (
              <article
                key={block.label}
                className="rounded-2xl border border-black/15 bg-white px-4 py-4 shadow-[0_8px_24px_rgba(17,24,39,0.05)] md:px-8 md:py-7"
              >
                {/* 모바일 전용 */}
                <div className="md:hidden">
                  <div className="flex items-start gap-3">
                    <div className="mt-[3px] h-4 w-4 shrink-0 rounded-[4px] bg-[#3B82F6]" />

                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] font-bold leading-[1.2] tracking-tight text-[#111827]">
                        [{block.label}]
                      </p>

                      <h3 className="mt-0.5 text-[15px] font-semibold leading-[1.45] tracking-tight text-[#111827]">
                        {block.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 whitespace-pre-line font-semibold text-[13px] leading-[1.85] tracking-[-0.01em] text-[#111827]">
                    {block.description}
                  </p>

                  <ul className="mt-6 space-y-1.5">
                    {block.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="text-[13px] leading-[1.82] tracking-[-0.01em] text-[#4B5563]"
                      >
                        <span className="mr-1 font-semibold text-[#111827]">-</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* PC 전용: 네 기존 구조 유지 */}
                <div className="hidden md:flex md:items-start md:gap-5">
                  <div className="md:mt-1 md:h-6 md:w-6 shrink-0 rounded-[5px] bg-[#3B82F6]" />

                  <div className="min-w-0 flex-1">
                    <h3 className="hidden text-[15px] font-semibold leading-[1.6] tracking-tight text-[#111827] md:block md:text-[22px] md:leading-[1.5]">
                      <span className="font-bold">[{block.label}]</span> {block.title}
                    </h3>

                    <p className="mt-3 whitespace-pre-line font-semibold text-[13px] leading-[1.85] tracking-[-0.01em] text-[#111827] md:mt-5 md:text-[15px] md:leading-[1.95]">
                      {block.description}
                    </p>

                    <ul className="mt-3 space-y-1.5 md:mt-10 md:space-y-0">
                      {block.bullets.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="text-[13px] leading-[1.82] tracking-[-0.01em] text-[#4B5563] md:text-[15px] md:leading-[1.95]"
                        >
                          <span className="mr-1 font-semibold text-[#111827]">-</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
