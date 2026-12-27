import Image from "next/image";
import type { AboutSection } from "@/content/about";

type OrganizationSection = Extract<AboutSection, { key: "organization" }>;

export default function AboutOrganizationSection({ item }: { item: OrganizationSection }) {
  return (
    <section className="w-full px-6 pb-16 md:pb-24" aria-labelledby="organization-title">
      <div className="mx-auto max-w-6xl border-t border-black/10 pt-16 md:pt-20">
        <h2 id="organization-title" className="text-base font-semibold tracking-tight text-[#2563EB] md:text-lg">
          {item.title}
        </h2>
        <p className="mt-5 whitespace-pre-line break-keep text-[32px] font-extrabold leading-[1.2] tracking-tight text-[#111827] md:mt-6 md:text-5xl md:leading-[1.16]">
          {item.headline}
        </p>
        <p className="mt-10 break-keep text-[15px] leading-[1.95] tracking-[-0.01em] text-[#4B5563] md:mt-12 md:text-lg md:leading-[2]">
          {item.description}
        </p>

        <div className="mt-8 text-center tracking-tight text-[#0D2540] md:mt-12">
          <div className="mx-auto w-52 max-w-full rounded-2xl bg-[#0D2540] px-4 py-4 md:w-80 md:py-6">
            <p className="text-[13px] font-medium tracking-wide text-[#AED6EF] md:text-[16px]">
              {item.director.role}
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-white md:text-[30px]">
              {item.director.title}
            </h3>
          </div>

          {/* 중앙선에서 각 부문으로 분기. 모바일에서는 두 행에 각각 연결 */}
          <div className="relative py-5 md:py-10">
            <div aria-hidden="true" className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-[#D5DFE8]" />
            <ul className="relative -mx-1.5 grid grid-cols-2 gap-y-4 md:-mx-3 lg:grid-cols-4 lg:before:absolute lg:before:inset-x-[12.5%] lg:before:h-0.5 lg:before:bg-[#D5DFE8]">
              {item.departments.map((department) => (
                <li
                  key={department.title}
                  className="relative flex px-1.5 pt-4 md:px-3 md:pt-8 max-lg:odd:before:absolute max-lg:odd:before:left-1/2 max-lg:odd:before:top-0 max-lg:odd:before:h-0.5 max-lg:odd:before:w-full max-lg:odd:before:bg-[#D5DFE8]"
                >
                  <div aria-hidden="true" className="absolute top-0 left-1/2 h-4 w-0.5 -translate-x-1/2 bg-[#D5DFE8] md:h-8" />
                  <div className="w-full rounded-xl border border-[#D5DFE8] border-t-4 border-t-[#2062A6] bg-white px-2 py-5 md:border-t-[6px] md:px-4 md:py-10">
                    <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#E8F3FB] md:size-28">
                      <Image
                        src={department.icon}
                        alt=""
                        width={70}
                        height={70}
                        className="h-auto w-[42px] object-contain md:w-[70px]"
                      />
                    </div>
                    <h4 className="mt-3 text-base font-bold md:mt-6 md:text-[22px]">
                      {department.title}
                    </h4>
                    <p className="mt-2 whitespace-pre-line break-keep text-[13px] leading-[1.65] tracking-[-0.01em] text-[#4B5563] md:mt-3 md:text-[16px]">
                      {department.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <ul className="relative isolate grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6 md:before:absolute md:before:inset-x-1/4 md:before:top-1/2 md:before:-z-10 md:before:h-0.5 md:before:bg-[#D5DFE8]">
            {item.locations.map((location) => {
              const primary = "primary" in location && location.primary;
              return (
                <li
                  key={location.title}
                  className={`flex flex-col justify-center rounded-xl px-2 py-4 md:px-4 md:py-6 ${
                    primary
                      ? "order-first col-span-2 bg-[#2062A6] text-white md:order-none md:col-span-1"
                      : "bg-[#E8F3FB]"
                  }`}
                >
                  <p className={`text-xs font-bold tracking-[0.15em] md:text-sm ${primary ? "text-[#D5EFFF]" : "text-[#18759B]"}`}>
                    {location.label}
                  </p>
                  <h3 className="mt-1 text-base font-bold md:text-[22px]">{location.title}</h3>
                  <p className={`mt-1 break-keep text-[13px] leading-[1.65] md:mt-2 md:text-[16px] ${primary ? "text-[#E1F1FF]" : "text-[#4B5563]"}`}>
                    {location.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
