"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Package,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Product } from "@/data/products";
import { useQuoteModal } from "@/components/layout/QuoteContext";

export function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const { openQuote } = useQuoteModal();

  return (
    <div className="bg-cream py-12 lg:py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Back Link */}
        <Link
          href={`/products?category=${product.category}`}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-forest hover:text-orange transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {product.categoryLabel}
        </Link>

        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/12] rounded-3xl overflow-hidden shadow-2xl border border-white bg-white">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute top-5 left-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-forest/90 backdrop-blur-sm px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-mango">
                  {product.categoryLabel}
                </span>
                {product.brand === "Mansa" && (
                  <span className="rounded-full bg-orange px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                    Mansa FMCG
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest leading-tight mb-4">
                {product.name}
              </h2>
              <p className="text-base text-charcoal/85 leading-relaxed">
                {product.fullDescription}
              </p>
            </div>

            {product.varieties && product.varieties.length > 0 && (
              <div className="rounded-2xl bg-white p-5 border border-forest/10">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-leaf mb-3">
                  Available Varieties
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.varieties.map((v) => (
                    <span
                      key={v}
                      className="rounded-full bg-cream px-3.5 py-1 text-xs font-semibold text-forest border border-forest/10"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Applications */}
            <div className="rounded-2xl bg-white p-5 border border-forest/10">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-leaf mb-3">
                Applications &amp; Uses
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.applications.map((app) => (
                  <li
                    key={app}
                    className="flex items-start gap-2 text-sm text-charcoal/85"
                  >
                    <CheckCircle2 className="h-4 w-4 text-leaf shrink-0 mt-0.5" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Packaging */}
            <div className="rounded-2xl bg-white p-5 border border-forest/10">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-orange mb-3">
                <Package className="h-4 w-4" />
                Verified Packaging &amp; Container Loadability
              </h3>
              <ul className="space-y-2">
                {product.packaging.map((pack) => (
                  <li
                    key={pack}
                    className="text-sm text-charcoal/85 pl-3 border-l-2 border-mango"
                  >
                    {pack}
                  </li>
                ))}
              </ul>
              {product.shelfLifeAndStorage && (
                <p className="mt-3 pt-3 border-t border-forest/10 text-xs text-charcoal/75">
                  <strong className="text-forest">Storage &amp; Shelf Life:</strong>{" "}
                  {product.shelfLifeAndStorage}
                </p>
              )}
            </div>

            {/* Enquiry CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => openQuote(product.name)}
                className="inline-flex items-center gap-2.5 rounded-full bg-forest px-8 py-4 text-sm font-bold text-cream shadow-lg shadow-forest/15 hover:bg-forest-deep transition-colors cursor-pointer"
              >
                <span>Enquire Now for {product.name}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-6 py-4 text-sm font-semibold text-forest hover:border-forest transition-colors"
              >
                Request Free Sample
              </Link>
            </div>
          </div>
        </div>

        {/* Specifications & Microbiology Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {product.specifications.length > 0 && (
            <div
              className={`${
                product.microbiology && product.microbiology.length > 0
                  ? "lg:col-span-7"
                  : "lg:col-span-12"
              } rounded-3xl bg-white p-6 sm:p-8 border border-forest/10 shadow-sm`}
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-leaf mb-4">
                <Sparkles className="h-4 w-4" />
                Verified Technical &amp; Organoleptic Specifications
              </div>
              <div className="divide-y divide-forest/10">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                  >
                    <span className="text-sm font-semibold text-forest">
                      {spec.label}
                    </span>
                    <span className="text-sm text-charcoal/80 sm:text-right">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {product.microbiology && product.microbiology.length > 0 && (
            <div className="lg:col-span-5 rounded-3xl bg-forest text-cream p-6 sm:p-8 shadow-lg">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-mango mb-4">
                <ShieldCheck className="h-4 w-4" />
                Microbiological Standards
              </div>
              <div className="divide-y divide-white/15">
                {product.microbiology.map((m) => (
                  <div
                    key={m.label}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <span className="text-sm font-medium text-cream/85">
                      {m.label}
                    </span>
                    <span className="text-sm font-bold text-mango">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-5 pt-4 border-t border-white/15 text-xs text-cream/75 leading-relaxed">
                Processed in FSSC 22000 &amp; multi-locational HACCP certified facilities under strict analytical supervision.
              </p>
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest mb-6">
              More in {product.categoryLabel}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/products/${rel.slug}`}
                  className="group rounded-2xl bg-white border border-forest/10 overflow-hidden hover:shadow-lg transition-all"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-cream-soft">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <h4 className="font-serif text-lg font-bold text-forest group-hover:text-leaf transition-colors mb-1.5">
                      {rel.name}
                    </h4>
                    <p className="text-xs text-charcoal/75 line-clamp-2">
                      {rel.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
