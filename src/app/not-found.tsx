import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center bg-cream pt-28 pb-20 px-4">
      <div className="max-w-lg text-center space-y-5">
        <span className="inline-block rounded-full bg-mango/25 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-forest">
          Page Not Found
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-forest">
          Lost in the Orchard?
        </h1>
        <p className="text-sm sm:text-base text-charcoal/75 leading-relaxed">
          The page you are looking for may have moved or been updated in our redesigned experience. Explore our products or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-deep transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-6 py-3 text-sm font-semibold text-forest hover:border-forest transition-colors"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </section>
  );
}
