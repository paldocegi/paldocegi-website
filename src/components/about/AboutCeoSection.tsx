import Image from "next/image";

type AboutCeoSectionProps = {
  item: {
    title: string;
    headline: string;
    paragraphs: readonly string[];
    signatureName: string;
    signatureImage?: string;
  };
};

export default function AboutCeoSection({ item }: AboutCeoSectionProps) {
  return (
    <section className="w-full px-6 pt-16 pb-16 md:pt-20 md:pb-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start">
          {/* Section label */}
          <p className="text-base font-semibold tracking-tight text-[#2563EB] md:text-lg">
            {item.title}
          </p>

          {/* Headline */}
          <h1 className="mt-5 whitespace-pre-line break-keep text-[32px] font-extrabold leading-[1.2] tracking-tight text-[#111827] md:mt-6 md:text-5xl md:leading-[1.16]">
            “{item.headline}”
          </h1>

          {/* Body */}
          <div className="mt-10 space-y-7 text-[15px] leading-[1.95] tracking-[-0.01em] text-[#4B5563] md:mt-12 md:space-y-8 md:text-lg md:leading-[2]">
            {item.paragraphs.map((text, idx) => (
              <p key={idx} className="break-keep whitespace-pre-line">
                {text}
              </p>
            ))}
          </div>

          {/* Signature */}
          <div className="mt-14 flex flex-col items-start gap-3 md:mt-16">
            {item.signatureImage && (
              <div className="relative h-16 w-40 md:h-20 md:w-48">
                <Image
                  src={item.signatureImage}
                  alt={item.signatureName}
                  fill
                  className="object-contain object-left"
                />
              </div>
            )}

            <p className="text-sm font-medium text-black/50 md:text-base">{item.signatureName}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
