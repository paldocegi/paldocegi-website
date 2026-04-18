"use client";

import { useEffect, useRef, useState } from "react";

interface WorksAnchorTitleProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export default function WorksAnchorTitle({ id, children, className = "" }: WorksAnchorTitleProps) {
  const [active, setActive] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const triggerHighlight = () => {
      if (window.location.hash === `#${id}`) {
        setActive(false);

        requestAnimationFrame(() => {
          setActive(true);

          if (timerRef.current) {
            window.clearTimeout(timerRef.current);
          }

          timerRef.current = window.setTimeout(() => {
            setActive(false);
          }, 700);
        });
      }
    };

    triggerHighlight();
    window.addEventListener("hashchange", triggerHighlight);

    return () => {
      window.removeEventListener("hashchange", triggerHighlight);
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [id]);

  return (
    <h2
      id={id}
      className={[
        "text-[26px] font-extrabold leading-[1.25] tracking-tight text-[#111827] md:text-[32px]",
        "transition-all duration-300 ease-out",
        active ? "scale-[1.015] text-[#111827]" : "scale-100",
        className,
      ].join(" ")}
    >
      {children}
    </h2>
  );
}
