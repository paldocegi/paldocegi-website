import Image from "next/image";
import Link from "next/link";
import type { ContactCardItem } from "@/content/site";

export default function ContactCard({ item }: { item: ContactCardItem }) {
  const className = `
    group flex flex-col items-center rounded-[28px] bg-white
    px-6 py-10 md:px-8 md:py-14
    border border-[#E5E7EB]
    transition-all duration-300 ease-out
    hover:bg-[#E5E7EB]
    hover:-translate-y-1.5
    hover:shadow-[0_20px_40px_rgba(17,24,39,0.08)]
  `;

  const content = (
    <>
      <div className="flex h-[140px] w-full items-center justify-center md:h-[220px]">
        <div className="relative h-[72px] w-[72px] md:h-[124px] md:w-[124px]">
          <Image
            src={item.icon}
            alt={item.text.replace(/[\[\]]/g, "")}
            fill
            className="object-contain transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </div>
      </div>

      <p className="mt-4 text-center text-[15px] font-semibold leading-[1.5] text-[#1F2937] md:mt-7 md:text-lg">
        {item.text}
      </p>
    </>
  );

  const isExternal = !!item.href && item.href.startsWith("http");

  if (isExternal) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={item.href ?? "/contact"} className={className}>
      {content}
    </Link>
  );
}
