import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { ProductsCatalogClient } from "@/components/products/ProductsCatalogClient";

export const metadata: Metadata = {
  title: "Products & Specifications",
  description:
    "Explore Jadli Foods' 11 product categories: Alphonso & Totapuri mango pulps, guava purees, tamarind concentrate, IQF fruit dices, bakery ingredients, and Mansa FMCG jams, pickles, sauces & canned foods.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Complete Product Portfolio"
        title="Nature's Goodness,"
        italicWord="Perfectly Preserved."
        description="Browse industrial aseptic fruit pulps, double-effect concentrates, IQF frozen fruits, bakery ingredients, and Mansa retail & HORECA food products."
        breadcrumb={[{ label: "Products" }]}
        image="/images/editorial/pulps-collection.jpg"
      />
      <Suspense
        fallback={
          <div className="py-20 text-center text-sm text-charcoal/70">
            Loading product portfolio...
          </div>
        }
      >
        <ProductsCatalogClient />
      </Suspense>
    </>
  );
}
