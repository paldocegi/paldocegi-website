"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { PortfolioContent } from "@/content/portfolio";
import styles from "./PortfolioClientMap.module.css";

type ClientMapProps = Pick<PortfolioContent["clients"], "map" | "capital" | "regions" | "countSuffix">;

const labelPositions = {
  top: "bottom-full left-1/2 mb-[1cqw] -translate-x-1/2",
  bottom: "top-full left-1/2 mt-[1cqw] -translate-x-1/2",
  left: "right-full top-1/2 mr-[1cqw] -translate-y-1/2",
  right: "left-full top-1/2 ml-[1cqw] -translate-y-1/2",
  rightOrBottom: "@max-lg:top-full @max-lg:left-1/2 @max-lg:mt-[1cqw] @max-lg:-translate-x-1/2 @lg:left-full @lg:top-1/2 @lg:ml-[1cqw] @lg:-translate-y-1/2",
};

const markerIntervalMs = 180;
const countDurationMs = 2400;

function CapitalCount({ total, suffix }: { total: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const start = performance.now();
    let frame: number;
    function tick(now: number) {
      const progress = Math.min(1, Math.max(0, now - start) / countDurationMs);
      setCount(Math.floor(total * progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [total]);

  return (
    <span className="text-[4.5cqw] font-extrabold text-white">
      <span className={styles.finalCount}>{total}{suffix}</span>
      <span aria-hidden="true" className={`${styles.animatedCount} tabular-nums`}>{count}{suffix}</span>
    </span>
  );
}

export default function PortfolioClientMap({ map: mapInfo, capital, regions, countSuffix }: ClientMapProps) {
  const markers = [capital, ...regions].sort((a, b) => a.y - b.y);

  return (
    <div className="@container relative mx-auto aspect-square w-full max-w-2xl lg:max-w-none">
      <Image src={mapInfo.src} alt="" fill />
      <ul
        aria-label={mapInfo.ariaLabel}
        className={`${styles.markers} absolute inset-0 text-[clamp(11px,calc(6px+1.6cqw),20px)] font-bold leading-tight`}
      >
        {markers.map((region, index) => {
          const isCapital = region === capital;
          return (
            <li
              key={region.name}
              style={{
                left: `${region.x}%`,
                top: `${region.y}%`,
                animationDelay: `${index * markerIntervalMs}ms`,
              }}
              className={`absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full ${
                isCapital
                  ? "size-[15cqw] bg-[#0D2540] shadow-[0_0_0_2cqw_#0D254029,0_0_0_4cqw_#0D254014]"
                  : "size-[calc(4px+5.8cqw)] bg-[#2062A6] shadow-[0_0_0_1cqw_#205CA633]"
              }`}
            >
              <span className={`absolute whitespace-nowrap rounded bg-white/80 px-[0.3cqw] ${labelPositions[region.label]} ${isCapital ? "text-[1.15em]" : ""}`}>
                {region.name}
              </span>
              {isCapital ? (
                <CapitalCount total={region.count} suffix={countSuffix} />
              ) : (
                <span className="text-[0.95em] font-extrabold text-white">{region.count}{countSuffix}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
