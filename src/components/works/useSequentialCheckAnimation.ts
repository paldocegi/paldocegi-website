"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Options = {
  leftCount: number;
  rightCount: number;
  stepDelay?: number;
  columnGapDelay?: number;
  threshold?: number;
};

export default function useSequentialCheckAnimation({
  leftCount,
  rightCount,
  stepDelay = 120,
  columnGapDelay = 220,
  threshold = 0.35,
}: Options) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);
  const [leftVisible, setLeftVisible] = useState<number[]>([]);
  const [rightVisible, setRightVisible] = useState<number[]>([]);

  useEffect(() => {
    const node = ref.current;
    if (!node || started) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setStarted(true);
        observer.disconnect();
      },
      { threshold },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [started, threshold]);

  useEffect(() => {
    if (!started) return;

    const timers: number[] = [];

    for (let i = 0; i < leftCount; i += 1) {
      timers.push(
        window.setTimeout(() => {
          setLeftVisible((prev) => [...prev, i]);
        }, i * stepDelay),
      );
    }

    const rightStart = leftCount * stepDelay + columnGapDelay;

    for (let i = 0; i < rightCount; i += 1) {
      timers.push(
        window.setTimeout(
          () => {
            setRightVisible((prev) => [...prev, i]);
          },
          rightStart + i * stepDelay,
        ),
      );
    }

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [started, leftCount, rightCount, stepDelay, columnGapDelay]);

  return {
    ref,
    leftSet: useMemo(() => new Set(leftVisible), [leftVisible]),
    rightSet: useMemo(() => new Set(rightVisible), [rightVisible]),
  };
}
