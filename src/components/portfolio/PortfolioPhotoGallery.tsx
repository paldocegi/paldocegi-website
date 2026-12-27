import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { galleryText, type PortfolioContent } from "@/content/portfolio";
import PortfolioPhotoViewer from "./PortfolioPhotoViewer";
import PortfolioThumbnails from "./PortfolioThumbnails";

type Gallery = PortfolioContent["gallery"];
type Props = {
  photos: Gallery["categories"][number]["photos"];
  viewer: Gallery["viewer"];
};

const maxDots = 10;
const swipeThreshold = 40;

export default function PortfolioPhotoGallery({ photos, viewer }: Props) {
  const [index, setIndex] = useState(0);
  const previewRef = useRef<HTMLImageElement>(null);
  const swipe = useRef<{ id: number; x: number; y: number } | null>(null);
  const photo = photos[index];
  const total = photos.length;
  const dotCount = Math.min(total, maxDots);
  const firstDot = Math.max(0, Math.min(index - Math.floor(dotCount / 2), total - dotCount));

  function startSwipe(event: PointerEvent<HTMLImageElement>) {
    if (!event.isPrimary || event.button !== 0) {
      swipe.current = null;
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function endSwipe(event: PointerEvent<HTMLImageElement>) {
    const start = swipe.current;
    swipe.current = null;
    if (!start || event.pointerId !== start.id) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < swipeThreshold || Math.abs(dx) <= Math.abs(dy)) return;

    setIndex((current) => Math.max(0, Math.min(total - 1, current + (dx < 0 ? 1 : -1))));
  }

  function selectThumbnail(target: number) {
    setIndex(target);
    const preview = previewRef.current;
    if (!preview) return;

    const { top, bottom } = preview.getBoundingClientRect();
    const headerBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
    if (top >= Math.max(0, headerBottom) && bottom <= window.innerHeight) return;

    preview.scrollIntoView({
      block: "center",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <div className="mx-auto mt-4 md:mt-6 lg:max-w-[min(54rem,90vh)]">
      <figure>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#E8F3FB] lg:aspect-[3/2]">
          <Image
            ref={previewRef}
            src={photo.src}
            alt={photo.caption}
            fill
            sizes="(min-width: 64rem) min(54rem, 90vh), calc(100vw - 3rem)"
            draggable={false}
            onPointerDown={startSwipe}
            onPointerUp={endSwipe}
            onPointerCancel={() => { swipe.current = null; }}
            className={`touch-pan-y touch-pinch-zoom select-none ${photo.portrait ? "object-contain" : "object-cover"}`}
          />
          <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#0D2540]/80 px-3 py-1 text-xs font-semibold text-white tabular-nums lg:hidden">
            {index + 1} / {total}
          </span>
          <PortfolioPhotoViewer src={photo.src} caption={photo.caption} labels={viewer} />
        </div>
        <figcaption aria-live="polite" aria-atomic="true" className="mt-3 break-keep text-sm font-semibold tracking-tight text-[#202B35] md:text-lg">
          {photo.caption}{" "}
          <span className="whitespace-nowrap font-medium text-[#5B6977]">
            {galleryText.position(index + 1, total)}
          </span>
        </figcaption>
      </figure>

      <div
        role="group"
        aria-label={galleryText.paginationLabel}
        className="relative h-11 max-w-full"
        style={{ width: `${dotCount * 2}rem` }}
      >
        {photos.slice(firstDot, firstDot + dotCount).map((entry, offset) => {
          const target = firstDot + offset;
          const active = target === index;
          const more = (offset === 0 && firstDot > 0) || (offset === dotCount - 1 && target < total - 1);
          return (
            <button
              key={entry.src}
              type="button"
              aria-label={galleryText.goTo(target + 1)}
              aria-current={active ? "true" : undefined}
              onClick={() => setIndex(target)}
              className="group absolute top-0 left-0 flex h-full cursor-pointer items-center justify-center rounded-lg focus-visible:outline-[#2062A6] motion-safe:transition-transform"
              style={{ width: `${100 / dotCount}%`, transform: `translateX(${offset * 100}%)` }}
            >
              <span className={`h-2 rounded-full motion-safe:transition-all ${active ? "w-5 bg-[#2062A6]" : "w-2 bg-[#C8D4E0] group-hover:bg-[#6394C6]"} ${more ? "scale-75" : ""}`} />
            </button>
          );
        })}
      </div>
      <p className="text-[13px] text-[#5B6977] lg:hidden">{galleryText.swipeHint}</p>
      <PortfolioThumbnails photos={photos} activeIndex={index} onSelect={selectThumbnail} />
    </div>
  );
}
