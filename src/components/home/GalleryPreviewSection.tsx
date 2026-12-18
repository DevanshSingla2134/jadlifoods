"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Camera, ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function GalleryPreviewSection() {
  const previewItems = GALLERY_ITEMS.slice(0, 8);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((i) => (i === null ? null : (i + 1) % previewItems.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + previewItems.length) % previewItems.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, previewItems.length]);

  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-leaf mb-3">
                <Camera className="h-4 w-4" />
                Visual Experience
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest leading-[1.1]">
                Inside Our Plants,{" "}
                <span className="italic font-normal text-orange">
                  Orchards &amp; Global Fairs.
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-forest hover:bg-forest hover:text-cream transition-colors"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        {/* Masonry-Inspired Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-5 space-y-5">
          {previewItems.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                data-cursor="Zoom"
                className="group relative block w-full overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-sm cursor-pointer text-left"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    item.aspect === "tall"
                      ? "aspect-[3/4]"
                      : item.aspect === "wide"
                      ? "aspect-[16/10]"
                      : "aspect-square"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                  <span className="self-end flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-forest shadow-md">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-mango">
                      {item.category}
                    </span>
                    <p className="font-serif text-base font-bold text-white leading-snug">
                      {item.title}
                    </p>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[120] bg-forest-deep/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl bg-forest border border-white/15 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-forest-deep/80 text-white hover:bg-mango hover:text-forest-deep transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + previewItems.length) % previewItems.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-forest-deep/80 text-white hover:bg-mango hover:text-forest-deep transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % previewItems.length)
                }
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-forest-deep/80 text-white hover:bg-mango hover:text-forest-deep transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <div className="aspect-[16/10] bg-black/40 flex items-center justify-center">
                <img
                  src={previewItems[lightboxIdx].image}
                  alt={previewItems[lightboxIdx].title}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="p-6 text-cream flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-mango">
                    {previewItems[lightboxIdx].category}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white">
                    {previewItems[lightboxIdx].title}
                  </h3>
                  <p className="text-xs text-cream/80 mt-0.5">
                    {previewItems[lightboxIdx].caption}
                  </p>
                </div>
                <span className="text-xs text-cream/60 tabular-nums">
                  {lightboxIdx + 1} / {previewItems.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
