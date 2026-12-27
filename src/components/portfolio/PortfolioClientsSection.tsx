import type { PortfolioContent } from "@/content/portfolio";
import PortfolioClientMap from "./PortfolioClientMap";

export default function PortfolioClientsSection({ item }: { item: PortfolioContent["clients"] }) {
  const stats = [
    { label: item.stats.capitalLabel, value: `${item.capital.count}${item.countSuffix}` },
    { label: item.stats.regionalLabel, value: `${item.regions.length}${item.stats.regionalUnit}` },
  ];

  return (
    <section className="w-full px-6 pt-16 md:pt-20" aria-labelledby="clients-title">
      <div className="mx-auto max-w-6xl border-b border-black/10 pb-16 md:pb-24">
        <p className="text-base font-semibold tracking-tight text-[#2563EB] md:text-lg">
          {item.eyebrow}
        </p>
        <h1
          id="clients-title"
          className="mt-5 break-keep text-[32px] font-extrabold leading-[1.2] tracking-tight text-[#111827] max-[23rem]:text-balance md:mt-6 md:text-5xl md:leading-[1.16]"
        >
          <span className="min-[23rem]:block">
            <span className="whitespace-nowrap">{item.title.region}</span> {item.title.scope}
          </span>{" "}
          {item.title.condition}{" "}
          <span className="min-[23rem]:block lg:inline">{item.title.promise}</span>
        </h1>
        <p className="mt-10 break-keep text-[15px] leading-[1.95] tracking-[-0.01em] text-[#4B5563] md:mt-12 md:text-lg md:leading-[2]">
          {item.description}
        </p>

        <div className="mt-12 grid gap-5 tracking-tight text-[#0D2540] md:mt-16 lg:grid-cols-[16.5rem_1fr] lg:gap-x-12">
          <div className="-mx-3 sm:mx-0 lg:col-start-2 lg:row-[1/3] lg:self-center">
            <PortfolioClientMap
              map={item.map}
              capital={item.capital}
              regions={item.regions}
              countSuffix={item.countSuffix}
            />
          </div>
          <p className="text-right text-[13px] leading-relaxed text-[#5B6977] md:text-sm lg:col-start-1 lg:row-start-3 lg:text-left">
            <span className="hidden lg:inline">{item.map.notePrefix} </span>{item.map.note}
          </p>

          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-5">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse items-center justify-center gap-1 rounded-2xl bg-[#E8F3FB] py-5 lg:py-7">
                <dt className="text-sm font-bold md:text-lg">{stat.label}</dt>
                <dd className="text-[32px] font-extrabold leading-tight text-[#2062A6] md:text-5xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="rounded-2xl border border-[#D5DFE8] px-5 pt-4 pb-5 md:px-6 md:pb-6 lg:flex lg:flex-col">
            <h2 className="text-base font-bold text-[#2062A6] md:text-lg">{item.regionsTitle}</h2>
            <ul className="mt-4 flex flex-wrap gap-2 md:mt-5 lg:grid lg:grow lg:grid-cols-2 lg:content-between lg:justify-items-start">
              {item.regions.map(({ name }) => (
                <li key={name} className="rounded-full border border-[#D5DFE8] px-3.5 py-1 text-sm md:px-4 md:text-base">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 grid gap-4 tracking-tight md:mt-12 md:grid-cols-2 md:gap-6">
          {item.sectors.map((sector) => (
            <div key={sector.title} className="rounded-2xl bg-[#E8F3FB] p-5 md:p-8">
              <h2 className="text-lg font-bold text-[#2062A6] md:text-2xl">{sector.title}</h2>
              <p className="mt-2 break-keep text-[15px] leading-relaxed text-[#202B35] md:text-lg">
                {sector.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
