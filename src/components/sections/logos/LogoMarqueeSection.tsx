import Image from "next/image";
import type { LogoItem, LogoMarqueeSection as LogoMarqueeSectionType } from "@/content/site";

function LogoBadge({ item }: { item: LogoItem }) {
  return (
    <div className="flex h-12 shrink-0 items-center justify-center px-3 md:h-16 md:px-6">
      <div className="relative h-7 w-[92px] transition duration-300 md:h-10 md:w-[148px]">
        <Image
          src={item.image}
          alt={item.name}
          width={160}
          height={40}
          unoptimized
          className="h-full w-full object-contain"
        />
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  durationSec = 40,
}: {
  items: readonly LogoItem[];
  durationSec?: number;
}) {
  const loop = [...items, ...items];

  type MarqueeStyle = React.CSSProperties & {
    "--marquee-duration": string;
  };

  return (
    <div
      className="overflow-hidden mix-blend-darken"
      style={{
        WebkitMaskImage: "linear-gradient(to right, transparent, black 4%, black 96%, transparent)",
        maskImage: "linear-gradient(to right, transparent, black 4%, black 96%, transparent)",
      }}
    >
      <div
        className={[
          "flex w-max items-center gap-2 py-1.5 md:gap-4 md:py-3",
          "animate-marquee",
          "motion-reduce:animate-none",
          "hover:[animation-play-state:paused]",
        ].join(" ")}
        style={
          {
            "--marquee-duration": `${durationSec}s`,
          } as MarqueeStyle
        }
      >
        {loop.map((item, idx) => (
          <LogoBadge key={`${item.key}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function LogoMarqueeSection({ section }: { section: LogoMarqueeSectionType }) {
  const desktopDuration = 40;
  const mobileDuration = 26;

  const half = Math.ceil(section.items.length / 2);
  const row1 = section.items.slice(0, half);
  const row2 = section.items.slice(half);

  return (
    <section className="w-full bg-white px-6 py-0">
      <div className="mx-auto max-w-7xl rounded-[28px] bg-[#F8FAFC] px-5 py-4 md:px-10 md:py-5">
        <div className="text-center">
          <h2 className="text-[22px] font-extrabold leading-[1.3] tracking-tight text-[#111827] md:text-3xl">
            <span className="whitespace-pre-line md:hidden">
              {section.mobileTitle ?? section.title}
            </span>
            <span className="hidden md:inline">{section.title}</span>
          </h2>
        </div>

        {/* Mobile: 2 rows */}
        <div className="mt-4 space-y-2 md:hidden">
          <MarqueeRow items={row1} durationSec={mobileDuration} />
          <MarqueeRow items={row2} durationSec={mobileDuration} />
        </div>

        {/* Desktop: 1 row */}
        <div className="mt-8 hidden md:block">
          <MarqueeRow items={section.items} durationSec={desktopDuration} />
        </div>
      </div>
    </section>
  );
}
