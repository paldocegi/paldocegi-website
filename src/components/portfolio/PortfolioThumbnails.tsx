import Image from "next/image";
import { useState } from "react";
import { galleryText, type PortfolioContent } from "@/content/portfolio";

type Props = {
  photos: PortfolioContent["gallery"]["categories"][number]["photos"];
  activeIndex: number;
  onSelect: (index: number) => void;
};

const mobilePreviewCount = 9;

export default function PortfolioThumbnails({ photos, activeIndex, onSelect }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section aria-labelledby="thumbnails-title" className="mt-7 lg:mt-4">
      <h4 id="thumbnails-title" className="mb-3 text-lg font-bold tracking-tight text-[#0D2540] lg:sr-only">
        {galleryText.thumbnailsTitle}
      </h4>
      <div className="grid grid-cols-3 gap-2 lg:grid-cols-6 lg:gap-3">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            aria-label={galleryText.thumbnailLabel(index + 1, photo.caption)}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => onSelect(index)}
            className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-lg border-[3px] border-[#E5EBF0] bg-[#E8F3FB] transition-colors hover:border-[#91B4D9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2540] aria-current:border-[#2062A6] ${!expanded && index >= mobilePreviewCount ? "hidden lg:block" : ""}`}
          >
            <Image
              src={photo.src}
              alt=""
              fill
              sizes="(min-width: 64rem) 9rem, calc((100vw - 4rem) / 3)"
              className="object-cover"
            />
            <span className="absolute bottom-1 left-1 rounded bg-[#0D2540]/80 px-1 py-0.5 text-[11px]/3 font-medium text-white tabular-nums lg:px-1.5 lg:text-xs">
              {index + 1}
            </span>
          </button>
        ))}
      </div>
      {!expanded && photos.length > mobilePreviewCount && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="mt-4 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D5DFE8] text-sm font-semibold text-[#0D2540] hover:bg-[#E8F3FB] lg:hidden"
        >
          {galleryText.showAll}
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="m3 6 5 5 5-5" />
          </svg>
        </button>
      )}
    </section>
  );
}
