// src/components/sections/nav/about/AboutKpiCards.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { AboutKpiCards as AboutKpiCardsType, AboutKpiCard } from "@/content/site";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/**
 * "4,200+" / "300+" / "1,500+" 같은 valueText를
 * { num: 4200, prefix: "", suffix: "+" } 형태로 파싱
 *
 * ✅ 나중에 서버에서 숫자만 내려오도록 바뀌어도 여기만 건드리면 됨.
 */
function parseValueText(raw: string) {
  const trimmed = (raw ?? "").trim();

  const match = trimmed.match(/(-?\d[\d,]*)/);
  if (!match) return { num: 0, prefix: "", suffix: trimmed };

  const numberPart = match[0];
  const num = Number(numberPart.replaceAll(",", "")) || 0;

  const startIdx = match.index ?? 0;
  const endIdx = startIdx + numberPart.length;

  const prefix = trimmed.slice(0, startIdx);
  const suffix = trimmed.slice(endIdx);

  return { num, prefix, suffix };
}

function formatNumber(n: number) {
  return Math.round(n).toLocaleString("ko-KR");
}

/**
 * CountUp
 * - inView 되면 0 -> target
 * - 1번만 재생
 */
function CountUp({
  rawValueText,
  play,
  durationMs = 900,
}: {
  rawValueText: string;
  play: boolean;
  durationMs?: number;
}) {
  const {
    num: target,
    prefix,
    suffix,
  } = useMemo(() => parseValueText(rawValueText), [rawValueText]);
  const [display, setDisplay] = useState<number>(0);
  const rafRef = useRef<number | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!play) return;
    if (startedRef.current) return;
    startedRef.current = true;

    const start = performance.now();
    const from = 0;
    const to = target;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      const v = from + (to - from) * eased;
      setDisplay(v);

      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [play, target, durationMs]);

  // play 전에는 최종값 보여주고 싶으면 target으로 바꾸면 됨.
  const shown = play ? display : target;

  return (
    <span className="tabular-nums">
      {prefix}
      {formatNumber(shown)}
      {suffix}
    </span>
  );
}

/**
 * inView once
 */
function useInViewOnce<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && !doneRef.current) {
          doneRef.current = true;
          setInView(true);
        }
      },
      { threshold: 0.35, ...options },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [options]);

  return { ref, inView };
}

/* -------------------- Charts -------------------- */

function Chart({ type, play }: { type: AboutKpiCard["chartType"]; play: boolean }) {
  if (type === "chart") return <ChartLineArea play={play} />;
  if (type === "mixGraph") return <MixGraphArea play={play} />;
  if (type === "accentGraph") return <AccentGraphArea play={play} />;
  return <AccentGraphArea play={play} />;
}

/**
 * ✅ ChartSlot: 모든 차트가 동일한 “바닥 기준선”을 공유
 * - items-end로 bottom align
 * - height를 고정해서 카드마다 바닥선 흔들림 방지
 */
function ChartSlot({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-6 flex h-[72px] w-full items-end justify-center md:mt-8 md:h-[92px]">
      {children}
    </div>
  );
}

function ChartLineArea({ play }: { play: boolean }) {
  const path =
    "M 12 78 " +
    "C 28 78, 30 70, 42 68 " +
    "S 60 72, 72 62 " +
    "S 90 52, 102 56 " +
    "S 120 66, 132 44 " +
    "S 150 62, 162 38 " +
    "S 180 48, 192 28 " +
    "S 216 34, 228 22";

  const area = `${path} L 228 90 L 12 90 Z`;

  const dots = [
    { x: 72, y: 62 },
    { x: 102, y: 56 },
    { x: 132, y: 44 },
    { x: 162, y: 38 },
    { x: 192, y: 28 },
    { x: 228, y: 22 },
  ];

  const lineRef = useRef<SVGPathElement | null>(null);
  const [len, setLen] = useState(1);

  useEffect(() => {
    if (!lineRef.current) return;
    try {
      setLen(lineRef.current.getTotalLength());
    } catch {
      setLen(1);
    }
  }, []);

  const dashOffset = play ? 0 : len;

  return (
    <svg
      viewBox="0 0 240 96"
      preserveAspectRatio="xMidYMax meet"
      className="h-[58px] w-[220px] max-w-full md:h-[72px] md:w-[260px]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lineAreaFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1D4ED8" stopOpacity="0.22" />
          <stop offset="1" stopColor="#1D4ED8" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* area */}
      <path
        d={area}
        fill="url(#lineAreaFill)"
        stroke="none"
        style={{
          opacity: play ? 1 : 0,
          transition: "opacity 700ms ease-out 120ms",
        }}
      />

      {/* line draw */}
      <path
        ref={lineRef}
        d={path}
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: len,
          strokeDashoffset: dashOffset,
          transition: play ? "stroke-dashoffset 900ms ease-out" : "none",
        }}
      />

      {/* dots */}
      {dots.map((p, idx) => (
        <g
          key={idx}
          style={{
            opacity: play ? 1 : 0,
            transition: `opacity 450ms ease-out ${350 + idx * 60}ms`,
          }}
        >
          <circle cx={p.x} cy={p.y} r="4.5" fill="#1D4ED8" />
          <circle cx={p.x} cy={p.y} r="7.5" fill="#1D4ED8" opacity="0.15" />
        </g>
      ))}
    </svg>
  );
}

function MixGraphArea({ play }: { play: boolean }) {
  const bars = [
    { h: 22, tone: "primary" },
    { h: 46, tone: "light" },
    { h: 32, tone: "primary" },
    { h: 36, tone: "muted" },
    { h: 68, tone: "primary" },
    { h: 44, tone: "light" },
    { h: 64, tone: "muted" },
  ] as const;

  return (
    <div className="flex h-[58px] w-full items-end justify-center gap-2.5 md:h-[72px] md:gap-3">
      {bars.map((b, idx) => {
        const bg =
          b.tone === "primary"
            ? "bg-[#3B82F6]"
            : b.tone === "light"
              ? "bg-[#DBEAFE]"
              : "bg-[#D1D5DB]";

        return (
          <div
            key={idx}
            className={cx("w-[18px] rounded-full", bg)}
            style={{
              height: `${b.h}px`,
              transformOrigin: "bottom",
              transform: play ? "scaleY(1)" : "scaleY(0)",
              transition: play ? `transform 650ms ease-out ${idx * 70}ms` : "none",
            }}
          />
        );
      })}
    </div>
  );
}

function AccentGraphArea({ play }: { play: boolean }) {
  const bars = [
    { h: 18, tone: "muted" },
    { h: 40, tone: "muted" },
    { h: 28, tone: "muted" },
    { h: 25, tone: "muted" },
    { h: 56, tone: "primary" },
    { h: 34, tone: "muted" },
    { h: 32, tone: "muted" },
  ] as const;

  return (
    <div className="flex h-[58px] w-full items-end justify-center gap-2.5 md:h-[72px] md:gap-3">
      {bars.map((b, idx) => {
        const bg = b.tone === "primary" ? "bg-[#1D4ED8]" : "bg-[#D1D5DB]";

        return (
          <div
            key={idx}
            className={cx("w-[18px] rounded-full", bg)}
            style={{
              height: `${b.h}px`,
              transformOrigin: "bottom",
              transform: play ? "scaleY(1)" : "scaleY(0)",
              transition: play ? `transform 650ms ease-out ${idx * 70}ms` : "none",
            }}
          />
        );
      })}
    </div>
  );
}

/* -------------------- Card -------------------- */

function KpiCard({ card, play }: { card: AboutKpiCard; play: boolean }) {
  return (
    <div className="h-full rounded-[24px] border border-[#EEF2F7] bg-white p-6 md:p-8 shadow-[0_10px_24px_rgba(17,24,39,0.05)]">
      <div className="text-center">
        <div className="min-h-[104px] md:min-h-[128px]">
          <div className="text-[15px] font-bold text-black/70">{card.title}</div>

          <div className="mt-2 text-4xl font-black tracking-tight tabular-nums text-[#111827] md:mt-3 md:text-5xl">
            <CountUp rawValueText={card.valueText} play={play} />
          </div>

          <div className="mt-2 min-h-[20px] text-sm font-medium text-black/60">
            {card.subText || ""}
          </div>
        </div>

        <ChartSlot>
          <Chart type={card.chartType} play={play} />
        </ChartSlot>
      </div>
    </div>
  );
}

export default function AboutKpiCards({ kpis }: { kpis: AboutKpiCardsType }) {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-stretch">
        {kpis.map((card) => (
          <KpiCardInView key={card.key} card={card} />
        ))}
      </div>
    </div>
  );
}

// ✅ 카드 단위로 inView 감지 (모바일: 각 카드 따로 / PC: 거의 동시에)
function KpiCardInView({ card }: { card: AboutKpiCard }) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>({
    threshold: 0.33, // ✅ "카드 1/3 보일 때"
    rootMargin: "0px 0px 0px 0px",
  });

  return (
    <div ref={ref}>
      <KpiCard card={card} play={inView} />
    </div>
  );
}
