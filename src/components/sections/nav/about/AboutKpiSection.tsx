import CtaButton from "@/components/ui/CtaButton";
import type { NavSectionItem } from "@/content/site";
import AboutKpiCards from "./AboutKpiCards";

type AboutItem = Extract<NavSectionItem, { type: "about_kpi_cards" }>;

export default function AboutKpiSection({ item }: { item: AboutItem }) {
  return (
    <section className="w-full">
      {/* TOP TEXT */}
      <div className="max-w-3xl">
        <h2 className="max-w-[720px] text-[32px] font-extrabold leading-[1.2] tracking-tight text-[#111827] md:text-4xl">
          <span className="whitespace-pre-line md:hidden">{item.mobileTitle ?? item.title}</span>
          <span className="hidden md:inline">{item.title}</span>
        </h2>

        <p className="mt-5 whitespace-pre-line text-[15px] leading-[1.75] text-[#374151] md:mt-6 md:text-lg md:leading-relaxed">
          {item.description}
        </p>

        {item.cta && (
          <div className="mt-8 md:mt-10">
            <CtaButton cta={item.cta} />
          </div>
        )}
      </div>

      {/* BOTTOM KPI CARDS */}
      <div className="mt-10 md:mt-12">
        <AboutKpiCards kpis={item.kpiCards} />
      </div>
    </section>
  );
}
