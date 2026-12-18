"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  ProductCategoryId,
} from "@/data/products";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { useQuoteModal } from "@/components/layout/QuoteContext";

export function ProductShowcaseSection() {
  const [activeCategory, setActiveCategory] = useState<ProductCategoryId | "all">("all");
  const { openQuote } = useQuoteModal();

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS.filter((p) => p.featured).slice(0, 9)
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const activeCategoryMeta = PRODUCT_CATEGORIES.find(
    (c) => c.id === activeCategory
  );

  return (
    <section
      id="products-showcase"
      className="bg-white py-20 lg:py-28 border-y border-forest/10"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-leaf mb-3">
                <Layers className="h-4 w-4" />
                Curated Product Portfolio
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest leading-[1.1]">
                Nature&apos;s Goodness,{" "}
                <span className="italic font-normal text-orange">
                  Perfectly Preserved.
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm text-charcoal/75 max-w-sm">
                Explore 11 specialized divisions—from 215 kg aseptic fruit pulps and IQF cubes to Mansa retail &amp; HORECA condiments.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-cream px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-forest hover:bg-forest hover:text-cream transition-colors"
              >
                <span>View Full Catalogue</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-10 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 pb-2 min-w-max sm:flex-wrap sm:min-w-0">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeCategory === "all"
                  ? "bg-forest text-cream shadow-md shadow-forest/15"
                  : "bg-cream text-charcoal/80 hover:bg-cream-soft hover:text-forest border border-forest/10"
              }`}
            >
              Featured Highlights
            </button>
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-forest text-cream shadow-md shadow-forest/15"
                    : "bg-cream text-charcoal/80 hover:bg-cream-soft hover:text-forest border border-forest/10"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Active Category Context Banner */}
        {activeCategoryMeta && (
          <div className="mb-8 rounded-2xl bg-cream p-5 sm:p-6 border border-forest/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange">
                {activeCategoryMeta.segment}
              </span>
              <h3 className="font-serif text-2xl font-bold text-forest">
                {activeCategoryMeta.name}
              </h3>
              <p className="text-sm text-charcoal/75 mt-1 max-w-2xl">
                {activeCategoryMeta.description}
              </p>
            </div>
            <Link
              href={`/products?category=${activeCategoryMeta.id}`}
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-cream hover:bg-forest-deep transition-colors"
            >
              Open Category Page
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}

        {/* Dynamic Product Grid with Varying Editorial Compositions */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => {
              const isFeaturedLead = activeCategory === "all" && idx === 0;
              return (
                <motion.article
                  key={product.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  data-cursor="Explore"
                  className={`group flex flex-col justify-between rounded-2xl border border-forest/12 bg-cream/60 overflow-hidden transition-all duration-300 hover:bg-cream hover:shadow-xl hover:shadow-forest/8 ${
                    isFeaturedLead ? "md:col-span-2 lg:col-span-2 lg:grid lg:grid-cols-12" : ""
                  }`}
                >
                  {/* Product Image */}
                  <Link
                    href={`/products/${product.slug}`}
                    className={`relative block overflow-hidden bg-cream-soft ${
                      isFeaturedLead
                        ? "aspect-[16/10] lg:aspect-auto lg:col-span-7 lg:h-full min-h-[280px]"
                        : "aspect-[16/11]"
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/35 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    <span className="absolute top-4 left-4 rounded-full bg-cream/95 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-forest shadow-sm">
                      {product.categoryLabel}
                    </span>
                    {product.brand === "Mansa" && (
                      <span className="absolute top-4 right-4 rounded-full bg-orange text-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] shadow-sm">
                        Mansa Brand
                      </span>
                    )}
                  </Link>

                  {/* Card Body */}
                  <div
                    className={`flex flex-col justify-between p-6 ${
                      isFeaturedLead ? "lg:col-span-5 lg:p-8" : "flex-1"
                    }`}
                  >
                    <div>
                      <Link href={`/products/${product.slug}`}>
                        <h3
                          className={`font-serif font-bold text-forest group-hover:text-leaf transition-colors mb-2.5 ${
                            isFeaturedLead ? "text-2xl sm:text-3xl" : "text-xl"
                          }`}
                        >
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-charcoal/75 leading-relaxed mb-4">
                        {product.shortDescription}
                      </p>

                      {/* Key Verified Spec Pills */}
                      {product.specifications.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {product.specifications.slice(0, 2).map((spec) => (
                            <span
                              key={spec.label}
                              className="inline-flex items-center rounded-lg bg-white px-2.5 py-1 text-[11px] font-medium text-forest border border-forest/10"
                            >
                              <strong className="mr-1 font-semibold">
                                {spec.label}:
                              </strong>
                              {spec.value}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-forest/10 flex items-center justify-between gap-3">
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-forest hover:text-leaf transition-colors"
                      >
                        <span>View Product</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => openQuote(product.name)}
                        className="rounded-full bg-forest px-4 py-2 text-xs font-semibold text-cream hover:bg-orange hover:text-white transition-colors cursor-pointer"
                      >
                        Enquire Now
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
