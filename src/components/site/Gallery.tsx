"use client";

import { useState } from "react";
import { X, ChevronRight } from "lucide-react";
import { GALLERY } from "@/lib/site-content";

export function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {GALLERY.map((g, i) => (
          <button
            key={g.src + i}
            type="button"
            onClick={() => setLightbox(i)}
            className={`group relative overflow-hidden rounded-xl sm:rounded-2xl cursor-pointer ${i % 7 === 0 ? "sm:col-span-2 sm:row-span-2 aspect-square sm:aspect-auto" : "aspect-square"}`}
            aria-label={`Open image: ${g.label}`}
          >
            <img
              src={g.src}
              alt={g.alt}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 right-2 sm:right-3 text-white text-xs sm:text-sm font-medium translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 text-left">
              {g.label}
            </div>
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <button
            className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full"
            onClick={() => setLightbox(null)}
            aria-label="Close image viewer"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-3 hover:bg-white/10 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((p) => (p === null ? 0 : (p - 1 + GALLERY.length) % GALLERY.length));
            }}
            aria-label="Previous image"
          >
            <ChevronRight className="h-6 w-6 rotate-180" />
          </button>
          <figure className="max-w-5xl max-h-[85vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={GALLERY[lightbox].src}
              alt={GALLERY[lightbox].alt}
              className="max-w-full max-h-[75vh] object-contain rounded-lg"
            />
            <figcaption className="text-white text-sm mt-4 text-center tabular-nums lining-nums">
              {GALLERY[lightbox].label} ({lightbox + 1} of {GALLERY.length})
            </figcaption>
          </figure>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-3 hover:bg-white/10 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((p) => (p === null ? 0 : (p + 1) % GALLERY.length));
            }}
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </>
  );
}
