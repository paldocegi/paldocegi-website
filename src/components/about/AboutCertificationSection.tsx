// src/components/about/AboutCertificationSection.tsx

import Image from "next/image";
import AboutLegalTable from "@/components/about/AboutLegalTable";
import type { AboutSection } from "@/content/about";

type CertificationSection = Extract<AboutSection, { key: "certifications" }>;

function CertificateImageCard({
  src,
  alt,
  priority = false,
  mobileMaxWidthClassName = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  mobileMaxWidthClassName?: string;
}) {
  return (
    <div className={["w-full", mobileMaxWidthClassName].join(" ").trim()}>
      <div className="relative w-full aspect-[0.79/1] md:aspect-[0.8/1]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
    </div>
  );
}

export default function AboutCertificationSection({ item }: { item: CertificationSection }) {
  return (
    <section className="w-full px-6 pb-16 md:pb-24">
      <div className="mx-auto max-w-6xl">
        <div className="border-t border-black/10 pt-16 md:pt-20">
          <p className="text-base font-semibold tracking-tight text-[#2563EB] md:text-lg">
            {item.title}
          </p>

          {/* 1. 등록증 2장 */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-2 md:gap-10">
            {item.licenses.map((src, idx) => (
              <CertificateImageCard
                key={src}
                src={src}
                alt={`등록증 ${idx + 1}`}
                priority={idx < 2}
                mobileMaxWidthClassName="mx-auto max-w-[300px] md:max-w-none"
              />
            ))}
          </div>

          {/* 2. 법적 설명 */}
          <div className="mt-10 space-y-10 md:mt-16 md:space-y-14">
            {item.legalSections.map((section) => (
              <div
                key={section.title}
                className="md:bg-transparent md:p-0 rounded-xl bg-[#FAFAFA] px-4 py-4 break-keep [overflow-wrap:anywhere]"
              >
                <h3 className="text-balance text-[15px] font-semibold leading-[1.6] tracking-tight text-[#111827] md:text-[20px]">
                  {section.title}
                </h3>

                <p className="mt-3 text-[14px] font-medium leading-[1.9] tracking-[-0.01em] text-[#111827] md:mt-0 md:text-[17px] md:max-w-none max-w-[520px]">
                  {section.description}
                </p>

                <ul className="mt-3 list-disc space-y-1 pl-4 text-[13px] font-medium leading-[1.7] tracking-[-0.01em] text-[#6B7280] md:mt-0 md:text-[15px]">
                  {section.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
                {"details" in section && (
                  <ul className="mt-1 space-y-1 pl-4 text-[13px] font-medium leading-[1.7] tracking-[-0.01em] text-[#6B7280] md:text-[15px]">
                    {section.details.map((detail) => (
                      <li key={detail} className="flex gap-2 before:content-['-']">
                        {detail}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* 3. 법적 표 */}
          <div className="mt-8 md:mt-20">
            <AboutLegalTable table={item.legalTable} />
          </div>

          {/* 4. 결론 */}
          <p className="mt-10 max-w-[1100px] text-[14px] font-semibold leading-[1.85] tracking-[-0.01em] text-[#111827] md:mt-12 md:text-[19px]">
            “{item.conclusion}”
          </p>

          {/* 5. 정비적격기업 인증 */}
          <div className="mt-24 md:mt-44">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-8">
              {item.qualification.images.map((src, idx) => (
                <CertificateImageCard key={src} src={src} alt={`정비적격기업 인증서 ${idx + 1}`} />
              ))}
            </div>

            <p className="mt-8 max-w-5xl text-[15px] font-semibold leading-[1.8] tracking-tight text-[#111827] md:mt-20 md:text-[19px]">
              “{item.qualification.quote}”
            </p>

            <p className="mt-4 max-w-5xl text-[14px] leading-[1.95] tracking-[-0.01em] text-[#374151] md:mt-4 md:text-[16px]">
              {item.qualification.description}
            </p>
          </div>

          {/* 6. 월드이엔씨 */}
          <div className="mt-24 md:mt-36">
            <div className="flex justify-center">
              <div className="relative w-[260px] md:w-[420px] aspect-[793/1121]">
                <Image
                  src={item.worldEC.image}
                  alt={item.worldEC.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 260px, 420px"
                />
              </div>
            </div>

            <h3 className="mt-6 text-[16px] font-semibold leading-[1.6] tracking-tight text-[#111827] md:mt-12 md:text-[20px]">
              “{item.worldEC.title}”
            </h3>

            <p className="mt-4 max-w-[520px] text-[14px] leading-[1.9] tracking-[-0.01em] text-[#374151] md:text-[16px] md:max-w-5xl">
              {item.worldEC.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
