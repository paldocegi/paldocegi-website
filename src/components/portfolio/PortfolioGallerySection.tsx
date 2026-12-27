"use client";

import { useState } from "react";
import { galleryText, type PortfolioContent } from "@/content/portfolio";
import PortfolioPhotoGallery from "./PortfolioPhotoGallery";

function categoryNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

export default function PortfolioGallerySection({ item }: { item: PortfolioContent["gallery"] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = item.categories[selectedIndex];

  return (
    <section className="w-full px-6 pt-16 pb-20 md:pt-20 md:pb-28 lg:pb-16" aria-labelledby="portfolio-title">
      <div className="mx-auto max-w-6xl">
        <p className="text-base font-semibold tracking-tight text-[#2563EB] md:text-lg">
          {item.eyebrow}
        </p>
        <h2
          id="portfolio-title"
          className="mt-5 break-keep text-[32px] font-extrabold leading-[1.2] tracking-tight text-[#111827] max-[23rem]:text-balance md:mt-6 md:text-5xl md:leading-[1.16]"
        >
          {item.title.map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
        </h2>
        <p className="mt-10 break-keep text-[15px] leading-[1.95] tracking-[-0.01em] text-[#4B5563] md:mt-12 md:text-lg md:leading-[2]">
          <span className="md:hidden">{item.mobileDescription}</span>
          <span className="hidden md:inline">{item.description}</span>
        </p>

        <div
          role="group"
          aria-label={item.categoryLabel}
          className="mt-12 grid grid-cols-3 gap-2 tracking-tight sm:gap-3 md:mt-16 lg:grid-cols-6 lg:gap-4"
        >
          {item.categories.map((category, index) => (
            <button
              key={category.title}
              type="button"
              aria-pressed={index === selectedIndex}
              onClick={() => setSelectedIndex(index)}
              className="group flex min-h-11 cursor-pointer flex-col items-center justify-center gap-1 rounded-full border border-[#D5DFE8] px-1 py-2 text-sm font-bold text-[#0D2540] transition-colors hover:border-[#2062A6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2062A6] aria-pressed:border-[#0D2540] aria-pressed:bg-[#0D2540] aria-pressed:text-white sm:text-base lg:min-h-32 lg:justify-start lg:rounded-2xl lg:border-transparent lg:bg-[#E8F3FB] lg:px-2 lg:py-6 lg:text-lg"
            >
              <span className="lg:hidden">{category.shortTitle}</span>
              <span className="hidden text-2xl text-[#2062A6] group-aria-pressed:text-[#9EDBFF] lg:block">
                {categoryNumber(index)}
              </span>
              <span className="hidden text-balance break-keep lg:block">{category.title}</span>
            </button>
          ))}
        </div>

        <h3 aria-live="polite" className="mt-8 flex items-baseline gap-3 border-b-2 border-[#0D2540] pb-3 text-xl font-bold tracking-tight text-[#0D2540] md:mt-12 md:text-3xl">
          <span className="text-[#2062A6]">{categoryNumber(selectedIndex)}</span>
          {selected.title}
          <span className="ml-auto hidden text-base font-medium text-[#5B6977] lg:block">
            {galleryText.total(selected.photos.length)}
          </span>
        </h3>
        <PortfolioPhotoGallery key={selected.title} photos={selected.photos} viewer={item.viewer} />
      </div>
    </section>
  );
}
