"use client";

import { useEffect, useMemo, useState } from "react";
import type { WorkBlock } from "@/content/works";
import useInViewOnce from "@/components/works/useInViewOnce";

type MergedTableBlock = Extract<WorkBlock, { type: "merged-table" }>;

function CheckMark({ checked, active }: { checked?: boolean; active: boolean }) {
  const isOn = !!checked && active;

  return (
    <div className="flex justify-center">
      <span
        className={[
          "inline-flex h-[20px] w-[20px] items-center justify-center rounded-full text-[12px] font-bold leading-none transition-all duration-300 ease-out md:h-5 md:w-5",
          isOn
            ? "scale-100 bg-[#2563EB] text-white opacity-100"
            : checked
              ? "scale-75 bg-[#F3F4F6] text-[#D1D5DB] opacity-40"
              : "scale-100 bg-[#F3F4F6] text-[#D1D5DB] opacity-100",
        ].join(" ")}
      >
        ✓
      </span>
    </div>
  );
}

function MergedTableRow({
  row,
  idx,
  isLast,
  onVisible,
  leftActive,
  rightActive,
}: {
  row: MergedTableBlock["rows"][number];
  idx: number;
  isLast: boolean;
  onVisible: (idx: number) => void;
  leftActive: boolean;
  rightActive: boolean;
}) {
  const { ref, visible } = useInViewOnce(0.55);

  useEffect(() => {
    if (visible) {
      onVisible(idx);
    }
  }, [visible, idx, onVisible]);

  return (
    <div
      ref={ref}
      className={[
        "grid grid-cols-[1.3fr_64px_64px] items-center px-3 py-2.5 md:grid-cols-[1.8fr_140px_140px] md:px-6 md:py-4",
        !isLast ? "border-b border-black/20" : "",
      ].join(" ")}
    >
      <p className="pr-2 text-[12px] leading-[1.6] text-[#111827] md:pr-4 md:text-[15px] md:leading-[1.7]">
        {row.label}
      </p>
      <CheckMark checked={row.left} active={leftActive} />
      <CheckMark checked={row.right} active={rightActive} />
    </div>
  );
}

export default function WorksMergedTableBlock({ block }: { block: MergedTableBlock }) {
  const meta = block.meta ?? [];

  const [seenRows, setSeenRows] = useState<number[]>([]);
  const [rightActiveRows, setRightActiveRows] = useState<number[]>([]);
  const [rightStarted, setRightStarted] = useState(false);

  const leftTargetIndexes = useMemo(
    () => block.rows.map((row, idx) => (row.left ? idx : -1)).filter((idx) => idx !== -1),
    [block.rows],
  );

  const rightTargetIndexes = useMemo(
    () => block.rows.map((row, idx) => (row.right ? idx : -1)).filter((idx) => idx !== -1),
    [block.rows],
  );

  const seenSet = useMemo(() => new Set(seenRows), [seenRows]);
  const rightSet = useMemo(() => new Set(rightActiveRows), [rightActiveRows]);

  const handleRowVisible = (idx: number) => {
    setSeenRows((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  useEffect(() => {
    if (rightStarted) return;

    const leftCompleted = leftTargetIndexes.every((idx) => seenSet.has(idx));
    if (!leftCompleted) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRightStarted(true);
  }, [seenSet, leftTargetIndexes, rightStarted]);

  useEffect(() => {
    if (!rightStarted) return;

    const timers: number[] = [];

    rightTargetIndexes.forEach((rowIdx, order) => {
      const timer = window.setTimeout(() => {
        setRightActiveRows((prev) => (prev.includes(rowIdx) ? prev : [...prev, rowIdx]));
      }, order * 140);
      timers.push(timer);
    });

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [rightStarted, rightTargetIndexes]);

  return (
    <div>
      <h3 className="text-[18px] font-bold tracking-tight text-[#111827] md:text-[24px]">
        ▪ {block.title}
      </h3>

      {meta.length > 0 && (
        <div className="mt-4 overflow-hidden rounded-2xl border border-black/20 bg-white md:mt-5">
          <table
            aria-label={block.title}
            className="w-full table-fixed text-[12px] leading-[1.35] text-[#111827] md:text-[17px] md:leading-[1.5]"
          >
            <colgroup>
              <col className="w-[72px] md:w-[184px]" />
              <col className="w-[68px] md:w-[156px]" />
              <col />
            </colgroup>
            {meta.map((group) => (
              <tbody key={group.label} className="border-b border-black/20 last:border-0">
                {group.items.map((item, idx) => (
                  <tr key={item.label} className="border-b border-black/20 last:border-0">
                    {idx === 0 && (
                      <th
                        scope="rowgroup"
                        rowSpan={group.items.length}
                        className="border-r border-black/20 text-center align-middle font-bold"
                      >
                        {group.label}
                      </th>
                    )}
                    <th scope="row" className="pl-2 text-left font-bold md:pl-6">
                      {item.label}
                    </th>
                    <td className="py-2.5 pr-3 leading-[1.65] break-keep md:py-4 md:pr-6 md:text-[15px] md:leading-[1.75]">
                      {item.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      )}

      <div className="mt-4 overflow-hidden rounded-2xl border border-black/20 bg-white md:mt-5">
        <div className="grid grid-cols-[1.3fr_64px_64px] items-center border-b border-black/20 bg-[#F3F4F6] px-3 py-2.5 text-center md:grid-cols-[1.8fr_140px_140px] md:px-6 md:py-4">
          {block.columns.map((col, idx) => (
            <div
              key={col}
              className={[
                "text-[12px] font-bold tracking-tight leading-[1.35] text-[#111827] md:text-[17px] md:leading-[1.5]",
                idx === 0 ? "text-left" : "break-keep",
              ].join(" ")}
            >
              {col}
            </div>
          ))}
        </div>

        <div>
          {block.rows.map((row, idx) => (
            <MergedTableRow
              key={`${row.label}-${idx}`}
              row={row}
              idx={idx}
              isLast={idx === block.rows.length - 1}
              onVisible={handleRowVisible}
              leftActive={!!row.left && seenSet.has(idx)}
              rightActive={!!row.right && rightSet.has(idx)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
