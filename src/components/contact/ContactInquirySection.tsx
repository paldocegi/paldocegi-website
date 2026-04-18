import Link from "next/link";
import { CONTACT } from "@/content/contact";

export default function ContactInquirySection() {
  const data = CONTACT.sections.inquiry;

  return (
    <section className="px-6 pt-14 pb-10 md:pt-20 md:pb-2">
      <div className="mx-auto max-w-6xl">
        <p className="text-[15px] font-semibold tracking-tight text-[#2563EB] md:text-lg">
          {data.badge}
        </p>

        <h2 className="mt-5 max-w-5xl whitespace-pre-line text-[22px] font-extrabold leading-[1.45] tracking-tight text-[#111827] md:mt-10 md:text-[32px] md:leading-[1.35]">
          {data.title}
        </h2>

        <p className="mt-8 text-[15px] font-semibold leading-[1.5] tracking-tight text-[#111827] md:mt-12 md:text-[24px]">
          [{data.inquiryLabel}]
        </p>

        <div className="mt-5 md:mt-8">
          <Link
            href={data.cta.href}
            target={data.cta.target}
            className="inline-flex items-center justify-center rounded-[18px] border-2 border-[#2563EB] px-7 py-3.5 text-[17px] font-semibold tracking-tight text-[#2563EB] transition-all duration-200 hover:bg-[#2563EB] hover:text-white md:rounded-[28px] md:px-12 md:py-5 md:text-[22px]"
          >
            <span>{data.cta.label}</span>
            <span className="ml-3 md:ml-4">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
