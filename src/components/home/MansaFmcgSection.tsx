"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Reveal, ImageReveal } from "@/components/motion/MotionPrimitives";

const MANSA_HIGHLIGHTS = [
  {
    name: "Fruit Jams",
    detail: "9 orchard & berry varieties in retail glass & HORECA packs",
    category: "jams",
  },
  {
    name: "Pickles & Chutneys",
    detail: "Mix, Mango, Lime, Green Chilli, Garlic & Sweet Mango Chutney",
    category: "pickles-chutneys",
  },
  {
    name: "Ketchup & Sauces",
    detail: "Tomato Ketchup, Green & Red Chilli, Soya & Hot & Sweet Sauce",
    category: "ketchup-sauces",
  },
  {
    name: "Squashes & Syrups",
    detail: "Orange, Litchi & Lemon Squashes plus Rose & Khus Syrups",
    category: "squash-syrups",
  },
  {
    name: "Culinary Vinegars",
    detail: "White & Black Vinegar in 180ml and 650ml kitchen bottles",
    category: "vinegar",
  },
  {
    name: "Canned Specialties",
    detail: "Mango Pulps, Fruit Cocktail, Pineapple Slices, Murabba & Saag",
    category: "canned-foods",
  },
];

export function MansaFmcgSection() {
  return (
    <section className="relative bg-cream py-20 lg:py-28 overflow-hidden">
      {/* Subtle warm fruit-inspired glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-mango/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[420px] w-[420px] rounded-full bg-orange/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Collage */}
          <div className="lg:col-span-6 space-y-5">
            <ImageReveal>
              <div className="relative aspect-[16/11] rounded-3xl overflow-hidden shadow-2xl shadow-orange/10 border border-white">
                <img
                  src="/images/editorial/mansa-fmcg-showcase.jpg"
                  alt="Mansa FMCG Jams, Pickles, Ketchup, Sauces and Fruit Squash"
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-5 left-5 rounded-full bg-forest/90 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-mango">
                  Mansa • &ldquo;Man Chaha Swaad&rdquo;
                </div>
              </div>
            </ImageReveal>

            <div className="grid grid-cols-2 gap-5">
              <ImageReveal delay={0.08}>
                <div className="aspect-[16/11] rounded-2xl overflow-hidden shadow-lg border border-white">
                  <img
                    src="/images/editorial/pickles-chutneys.jpg"
                    alt="Traditional Indian Pickles and Mango Chutneys"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </ImageReveal>
              <ImageReveal delay={0.14}>
                <div className="aspect-[16/11] rounded-2xl overflow-hidden shadow-lg border border-white">
                  <img
                    src="/images/editorial/squash-syrups.jpg"
                    alt="Refreshing Orange Squash, Rose and Khus Syrups"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </ImageReveal>
            </div>
          </div>

          {/* Right Consumer FMCG Story */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-orange/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-orange">
                <Sparkles className="h-3.5 w-3.5" />
                Signature Consumer &amp; HORECA Brand
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest leading-[1.1]">
                Bringing the Taste of Nature to{" "}
                <span className="italic font-normal text-orange">
                  Every Table.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-base text-charcoal/80 leading-relaxed">
                Crafted in the pure foothills of the Himalayas at our Bhagwanpur,
                Roorkee plant, <strong className="text-forest">Mansa</strong>{" "}
                transforms traditional Indian culinary recipes and orchard fruits
                into vibrant everyday staples—trusted across domestic homes,
                HORECA kitchens, and international retail shelves.
              </p>
            </Reveal>

            {/* Interactive Category Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {MANSA_HIGHLIGHTS.map((item, idx) => (
                <Reveal key={item.name} delay={0.05 * idx}>
                  <Link
                    href={`/products?category=${item.category}`}
                    className="group block rounded-2xl bg-white p-4 border border-forest/10 hover:border-orange/50 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-serif text-base font-bold text-forest group-hover:text-orange transition-colors">
                        {item.name}
                      </h3>
                      <ArrowRight className="h-3.5 w-3.5 text-forest/40 group-hover:text-orange group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <p className="text-xs text-charcoal/70 leading-relaxed">
                      {item.detail}
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.25}>
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/products?segment=Mansa+FMCG"
                  className="inline-flex items-center gap-2.5 rounded-full bg-orange px-7 py-4 text-sm font-bold text-white shadow-lg shadow-orange/25 hover:bg-forest transition-colors"
                >
                  <span>Explore Mansa Products</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-6 py-4 text-sm font-semibold text-forest hover:border-forest transition-colors"
                >
                  Private Label &amp; HORECA Inquiries
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
