"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/gallery";
import { PageHero } from "@/components/shared/PageHero";

const GALLERY_FILTERS: Array<"All" | GalleryItem["category"]> = [
  "All",
  "Manufacturing",
  "Products",
  "Exhibitions & Awards",
  "Orchards & CSR",
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<"All" | GalleryItem["category"]>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === filter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((i) => (i === null ? null : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + items.length) % items.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, items.length]);

  return (
    <>
      <PageHero
        eyebrow="Visual Archive"
        title="Inside Jadli"
        italicWord="Foods."
        description="A closer look at our multi-locational processing units, tropical harvests, international exhibition pavilions, and award-winning product portfolio."
        breadcrumb={[{ label: "Gallery" }]}
        image="/images/jadli/factory/factory-1.jpg"
      />

      <section className="bg-cream py-14 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap gap-2 mb-10">
            {GALLERY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setLightboxIdx(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  filter === cat
                    ? "bg-forest text-cream shadow-sm"
                    : "bg-white text-charcoal/80 border border-forest/10 hover:border-forest/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                data-cursor="Zoom"
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-sm cursor-pointer text-left"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="p-4 bg-white border-t border-forest/5 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-leaf">
                      {item.category}
                    </span>
                    <h2 className="font-serif text-base font-bold text-forest">
                      {item.title}
                    </h2>
                    <p className="text-xs text-charcoal/70 mt-0.5">
                      {item.caption}
                    </p>
                  </div>
                  <span className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full bg-cream text-forest group-hover:bg-forest group-hover:text-white transition-colors">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightboxIdx !== null && items[lightboxIdx] && (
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
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-forest-deep/80 text-white hover:bg-mango hover:text-forest-deep cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + items.length) % items.length)
                }
                aria-label="Previous image"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-forest-deep/80 text-white hover:bg-mango hover:text-forest-deep cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-forest-deep/80 text-white hover:bg-mango hover:text-forest-deep cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <div className="aspect-[16/10] bg-black/40 flex items-center justify-center">
                <img
                  src={items[lightboxIdx].image}
                  alt={items[lightboxIdx].title}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="p-6 text-cream flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-mango">
                    {items[lightboxIdx].category}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white">
                    {items[lightboxIdx].title}
                  </h3>
                  <p className="text-xs text-cream/80 mt-0.5">
                    {items[lightboxIdx].caption}
                  </p>
                </div>
                <span className="text-xs text-cream/60 tabular-nums">
                  {lightboxIdx + 1} / {items.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
