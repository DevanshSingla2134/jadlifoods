"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, FileDown, X } from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  ProductCategoryId,
} from "@/data/products";
import { COMPANY_INFO } from "@/data/company";
import { useQuoteModal } from "@/components/layout/QuoteContext";

export function ProductsCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { openQuote } = useQuoteModal();

  const paramCategory = searchParams.get("category") as ProductCategoryId | null;
  const paramSegment = searchParams.get("segment");

  const selectedCategory: ProductCategoryId | "all" =
    paramCategory && PRODUCT_CATEGORIES.some((c) => c.id === paramCategory)
      ? paramCategory
      : "all";
  const selectedSegment = paramSegment || "All";

  const [query, setQuery] = useState("");

  const handleSelectCategory = (catId: ProductCategoryId | "all") => {
    if (catId === "all") {
      router.replace("/products", { scroll: false });
    } else {
      router.replace(`/products?category=${catId}`, { scroll: false });
    }
  };

  const handleSelectSegment = (seg: string) => {
    if (seg === "All") {
      router.replace("/products", { scroll: false });
    } else {
      router.replace(`/products?segment=${encodeURIComponent(seg)}`, { scroll: false });
    }
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (selectedCategory !== "all" && p.category !== selectedCategory) {
        return false;
      }
      if (selectedSegment === "Mansa FMCG" && p.brand !== "Mansa") {
        return false;
      }
      if (selectedSegment === "Industrial & Export" && p.brand !== "Jadli Foods") {
        return false;
      }
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${p.name} ${p.categoryLabel} ${p.shortDescription} ${(
          p.varieties || []
        ).join(" ")}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [selectedCategory, selectedSegment, query]);

  const activeCategoryMeta = PRODUCT_CATEGORIES.find(
    (c) => c.id === selectedCategory
  );

  return (
    <section className="bg-cream py-14 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Top Controls: Segment + Search + Catalogue PDFs */}
        <div className="rounded-3xl bg-white p-5 sm:p-6 border border-forest/10 shadow-sm mb-8 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Segment Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {["All", "Industrial & Export", "Mansa FMCG"].map((seg) => (
                <button
                  key={seg}
                  type="button"
                  onClick={() => handleSelectSegment(seg)}
                  className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                    selectedSegment === seg
                      ? "bg-forest text-cream shadow-sm"
                      : "bg-cream text-charcoal/80 hover:bg-cream-soft"
                  }`}
                >
                  {seg}
                </button>
              ))}
            </div>

            {/* Search & PDF Links */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-72">
                <Search className="h-4 w-4 text-charcoal/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search pulps, IQF, jams, pickles..."
                  className="w-full rounded-full border border-forest/15 bg-cream/60 pl-10 pr-9 py-2 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-forest focus:bg-white focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/50 hover:text-forest"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <a
                href={COMPANY_INFO.catalogues.international}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 px-4 py-2 text-xs font-semibold text-forest hover:bg-forest hover:text-cream transition-colors"
              >
                <FileDown className="h-3.5 w-3.5" />
                Export PDF
              </a>
              <a
                href={COMPANY_INFO.catalogues.mansa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-orange/30 px-4 py-2 text-xs font-semibold text-orange hover:bg-orange hover:text-white transition-colors"
              >
                <FileDown className="h-3.5 w-3.5" />
                Mansa PDF
              </a>
            </div>
          </div>

          {/* 11 Category Filter Bar */}
          <div className="pt-4 border-t border-forest/10 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectCategory("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-mango text-forest-deep font-bold"
                  : "bg-cream/80 text-charcoal/75 hover:text-forest border border-forest/10"
              }`}
            >
              All 11 Categories
            </button>
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-mango text-forest-deep font-bold"
                    : "bg-cream/80 text-charcoal/75 hover:text-forest border border-forest/10"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Category Overview */}
        {activeCategoryMeta && (
          <div className="mb-8 rounded-2xl bg-forest text-cream p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-mango">
                {activeCategoryMeta.segment}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                {activeCategoryMeta.name}
              </h2>
              <p className="text-sm text-cream/85 mt-1.5 max-w-2xl">
                {activeCategoryMeta.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openQuote(activeCategoryMeta.name)}
              className="shrink-0 rounded-full bg-mango px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-forest-deep hover:bg-white transition-colors cursor-pointer"
            >
              Request Category Quote
            </button>
          </div>
        )}

        {/* Results Count */}
        <div className="mb-6 flex items-center justify-between text-xs text-charcoal/70">
          <span>
            Showing <strong className="text-forest">{filteredProducts.length}</strong>{" "}
            {filteredProducts.length === 1 ? "product line" : "product lines"}
          </span>
          {(selectedCategory !== "all" || selectedSegment !== "All" || query) && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                router.replace("/products", { scroll: false });
              }}
              className="font-semibold text-forest underline underline-offset-4 hover:text-orange cursor-pointer"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center border border-forest/10">
            <h3 className="font-serif text-2xl font-bold text-forest mb-2">
              No matching products found
            </h3>
            <p className="text-sm text-charcoal/75 mb-6">
              Try clearing your search or selecting another product category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                router.replace("/products", { scroll: false });
              }}
              className="rounded-full bg-forest px-6 py-3 text-xs font-semibold text-cream"
            >
              View All Products
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.article
                  key={product.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  data-cursor="View"
                  className="group flex flex-col justify-between rounded-2xl bg-white border border-forest/10 overflow-hidden hover:shadow-xl hover:shadow-forest/8 transition-all duration-300"
                >
                  <div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="relative block aspect-[16/11] overflow-hidden bg-cream-soft"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-3.5 left-3.5 rounded-full bg-cream/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-forest shadow-xs">
                        {product.categoryLabel}
                      </span>
                      {product.brand === "Mansa" && (
                        <span className="absolute top-3.5 right-3.5 rounded-full bg-orange text-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em]">
                          Mansa
                        </span>
                      )}
                    </Link>

                    <div className="p-6">
                      <Link href={`/products/${product.slug}`}>
                        <h3 className="font-serif text-xl font-bold text-forest group-hover:text-leaf transition-colors mb-2">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-charcoal/75 leading-relaxed mb-4">
                        {product.shortDescription}
                      </p>

                      {product.varieties && product.varieties.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {product.varieties.slice(0, 4).map((v) => (
                            <span
                              key={v}
                              className="rounded-md bg-cream px-2 py-0.5 text-[11px] font-medium text-forest border border-forest/10"
                            >
                              {v}
                            </span>
                          ))}
                          {product.varieties.length > 4 && (
                            <span className="rounded-md bg-cream px-2 py-0.5 text-[11px] font-medium text-charcoal/65">
                              +{product.varieties.length - 4} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-forest/10 flex items-center justify-between gap-3">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-forest hover:text-leaf transition-colors"
                    >
                      <span>Specifications</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => openQuote(product.name)}
                      className="rounded-full bg-forest px-4 py-2 text-xs font-semibold text-cream hover:bg-orange hover:text-white transition-colors cursor-pointer"
                    >
                      Enquire Now
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
