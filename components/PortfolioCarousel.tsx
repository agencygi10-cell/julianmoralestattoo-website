"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ARTIST } from "@/lib/site";

const studioImage = (src: string) =>
  /tattoo-0[12]\.webp$/.test(src) ? src : src.replace(/\.[^.]+$/, "-studio.webp");

export default function PortfolioCarousel({
  images,
  className = "",
  mobileVisibleCount,
}: {
  images: string[];
  className?: string;
  mobileVisibleCount?: number;
}) {
  const [active, setActive] = useState<number | null>(null);
  const isOpen = active !== null;
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const touchStart = useRef<number | null>(null);
  const close = useCallback(() => {
    setActive(null);
    requestAnimationFrame(() => trigger.current?.focus());
  }, []);
  const change = useCallback((direction: number) => {
    setActive((index) => index === null ? null : (index + direction + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") change(1);
      if (event.key === "ArrowLeft") change(-1);
      if (event.key === "Tab") {
        const controls = document.querySelectorAll<HTMLButtonElement>("[data-carousel-control]");
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close, change]);

  return (
    <>
      <div className={`work-grid ${className}`}>
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            className={`work-item w-full cursor-zoom-in text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${mobileVisibleCount !== undefined && index >= mobileVisibleCount ? "hidden sm:block" : ""}`}
            aria-label={`Open tattoo ${index + 1} of ${images.length}`}
            onClick={(event) => {
              trigger.current = event.currentTarget;
              setActive(index);
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={studioImage(src)} alt={`${ARTIST.name} tattoo work ${index + 1}`} loading={index === 0 ? "eager" : "lazy"} />
          </button>
        ))}
      </div>
      {active !== null && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 text-white sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Tattoo portfolio carousel"
          onClick={(event) => { if (event.target === event.currentTarget) close(); }}
          onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            if (touchStart.current === null) return;
            const distance = event.changedTouches[0]?.clientX - touchStart.current;
            if (Math.abs(distance) > 50) change(distance < 0 ? 1 : -1);
            touchStart.current = null;
          }}
        >
          <button ref={closeButton} data-carousel-control type="button" onClick={close} aria-label="Close gallery" className="absolute right-4 top-4 z-10 rounded-full border border-white/30 bg-black/60 p-3 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><X size={22} /></button>
          <button data-carousel-control type="button" onClick={() => change(-1)} aria-label="Previous tattoo" className="absolute bottom-5 left-4 z-10 rounded-full border border-white/30 bg-black/70 p-3 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:bottom-auto sm:left-6"><ChevronLeft size={24} /></button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={images[active]} src={studioImage(images[active])} alt={`${ARTIST.name} tattoo work ${active + 1}`} className="max-h-[calc(100dvh-7rem)] max-w-full object-contain sm:max-w-[calc(100vw-12rem)]" />
          <button data-carousel-control type="button" onClick={() => change(1)} aria-label="Next tattoo" className="absolute bottom-5 right-4 z-10 rounded-full border border-white/30 bg-black/70 p-3 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:bottom-auto sm:right-6"><ChevronRight size={24} /></button>
          <span className="absolute bottom-8 left-1/2 -translate-x-1/2 text-sm tracking-widest text-white/80" aria-live="polite">{active + 1} / {images.length}</span>
        </div>,
        document.body,
      )}
    </>
  );
}
