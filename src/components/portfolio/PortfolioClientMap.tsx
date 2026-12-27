"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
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

// 지도 높이의 6%를 스크롤하는 동안 마커가 나타나고, 10% 동안 숫자가 증가한다.
const markerRange = 6;
const countRange = 10;

function progress(position: number, start: number, range: number) {
  return Math.min(1, Math.max(0, (position - start) / range));
}

export default function PortfolioClientMap({ map: mapInfo, capital, regions, countSuffix }: ClientMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [revealedY, setRevealedY] = useState(0);
  const capitalCount = Math.floor(capital.count * progress(revealedY, capital.y, countRange));

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    let furthestScroll = 0;
    const end = Math.max(capital.y + countRange, ...regions.map((r) => r.y + markerRange));

    function onScroll() {
      const scroll = window.scrollY;
      if (scroll <= furthestScroll || !map) return;
      furthestScroll = scroll;

      const { top, height } = map.getBoundingClientRect();
      if (!height) return;

      // 첫 화면에 지도가 이미 보이더라도 실제로 내린 거리만큼만 진행한다.
      const visibleY = ((window.innerHeight - top) / height) * 100;
      const scrolledY = capital.y + (scroll / height) * 100;
      const nextY = Math.min(visibleY, scrolledY);
      setRevealedY((previous) => Math.max(previous, nextY));
      if (nextY >= end) window.removeEventListener("scroll", onScroll);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [capital.y, regions]);

  return (
    <div ref={mapRef} className="@container relative mx-auto aspect-square w-full max-w-2xl lg:max-w-none">
      <Image src={mapInfo.src} alt="" fill />
      <ul
        aria-label={mapInfo.ariaLabel}
        className={`${styles.markers} absolute inset-0 text-[clamp(11px,calc(6px+1.6cqw),20px)] font-bold leading-tight`}
      >
        {[capital, ...regions].map((region) => {
          const isCapital = region === capital;
          const value = `${region.count}${countSuffix}`;
          return (
            <li
              key={region.name}
              style={{
                left: `${region.x}%`,
                top: `${region.y}%`,
                "--reveal": progress(revealedY, region.y, markerRange),
              } as CSSProperties}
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
                <span className="text-[4.5cqw] font-extrabold text-white">
                  <span className="sr-only motion-reduce:not-sr-only">{value}</span>
                  <span aria-hidden="true" className="tabular-nums motion-reduce:hidden">
                    {revealedY <= capital.y ? value : `${capitalCount}${countSuffix}`}
                  </span>
                </span>
              ) : (
                <span className="text-[0.95em] font-extrabold text-white">{value}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
