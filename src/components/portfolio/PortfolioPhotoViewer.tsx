import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PortfolioContent } from "@/content/portfolio";

type Props = {
  src: string;
  caption: string;
  labels: PortfolioContent["gallery"]["viewer"];
};

export default function PortfolioPhotoViewer({ src, caption, labels }: Props) {
  const viewerRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = viewerRef.current;
    if (!open || !dialog) return;

    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => dialog.close();
    const root = document.documentElement;
    const previousOverflow = root.style.overflowY;

    dialog.showModal();
    root.style.overflowY = "hidden";
    desktop.addEventListener("change", close);
    return () => {
      root.style.overflowY = previousOverflow;
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="absolute inset-0 hidden cursor-zoom-in items-end justify-end p-4 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white lg:flex"
      >
        <span className="flex items-center gap-2 rounded-full bg-[#0D2540]/80 px-4 py-2 text-sm font-semibold text-white">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="10" cy="10" r="7" />
            <path d="M15 15l6 6M7 10h6M10 7v6" />
          </svg>
          {labels.open}
        </span>
      </button>
      <dialog
        ref={viewerRef}
        aria-label={caption}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto h-dvh max-h-none w-full max-w-none cursor-zoom-out bg-transparent text-white backdrop:bg-black/90"
      >
        <div className="flex h-16 items-center justify-between gap-4 px-6">
          <p className="font-semibold">{caption}</p>
          <button
            type="button"
            onClick={() => viewerRef.current?.close()}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 hover:bg-white/15"
          >
            {labels.close}
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </div>
        {open && (
          <div className="pointer-events-none absolute inset-x-6 top-16 bottom-6">
            <Image src={src} alt={caption} fill unoptimized className="object-contain" />
          </div>
        )}
      </dialog>
    </>
  );
}
