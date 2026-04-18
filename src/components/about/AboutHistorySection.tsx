"use client";

import { useEffect, useRef, useState } from "react";

type HistoryItem = {
  year: string;
  events: readonly string[];
};

type AboutHistorySectionProps = {
  item: {
    title: string;
    items: readonly HistoryItem[];
  };
};

function isSubItem(text: string) {
  return text.trim().startsWith("-");
}

function HistoryRow({ history, index }: { history: HistoryItem; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 gap-y-3 md:grid-cols-[88px_1fr] md:gap-x-8"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(18px)",
        transition: `opacity 650ms ease, transform 650ms ease`,
        transitionDelay: `${index * 50}ms`,
      }}
    >
      {/* Mobile: year top / Desktop: left column */}
      <div className="text-[24px] font-extrabold leading-none tracking-tight text-[#111827] md:text-[30px]">
        {history.year}
      </div>

      {/* Mobile: stacked block / Desktop: right column */}
      <div className="border-l border-[#CBD5E1] pl-5 md:self-stretch md:pl-8">
        <ul className="space-y-2 pt-1 md:pt-5 md:space-y-2.5">
          {history.events.map((event, idx) => {
            const sub = isSubItem(event);

            return (
              <li
                key={`${history.year}-${idx}`}
                className={
                  sub
                    ? "pl-2 text-[14px] leading-[1.75] tracking-[-0.01em] text-[#6B7280] md:pl-3 md:text-[17px] md:leading-[1.8]"
                    : `text-[14px] leading-[1.75] tracking-[-0.01em] text-[#4B5563] md:text-lg md:leading-[1.8] ${
                        idx === 0 ? "font-semibold text-[#111827]" : "font-medium"
                      }`
                }
              >
                {sub ? event.replace(/^\-\s*/, "– ") : event}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function AboutHistorySection({ item }: AboutHistorySectionProps) {
  return (
    <section className="w-full px-6 pb-16 md:pb-24">
      <div className="mx-auto max-w-6xl">
        <div className="border-t border-black/10 pt-16 md:pt-20">
          <p className="text-base font-semibold tracking-tight text-[#2563EB] md:text-lg">
            {item.title}
          </p>

          <div className="mt-8 md:mt-12">
            <div className="space-y-10 md:space-y-14">
              {item.items.map((history, index) => (
                <HistoryRow key={history.year} history={history} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
