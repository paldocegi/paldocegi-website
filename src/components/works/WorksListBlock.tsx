"use client";

import type { WorkBlock } from "@/content/works";

type ListBlock = Extract<WorkBlock, { type: "list" }>;

export default function WorksListBlock({ block }: { block: ListBlock }) {
  return (
    <div>
      <div className="mt-5 overflow-hidden rounded-2xl border border-black/20 bg-white">
        <div>
          {block.items.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className={[
                "px-5 py-3 md:px-6 md:py-4",
                idx !== block.items.length - 1 ? "border-b border-black/20" : "",
              ].join(" ")}
            >
              <p className="text-[13px] leading-[1.75] text-[#111827] md:text-[15px]">• {item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
