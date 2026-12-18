"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, MapPin, Award, ArrowRight } from "lucide-react";
import { NEWS_ITEMS, NewsItem } from "@/data/news";
import { PageHero } from "@/components/shared/PageHero";

const CATEGORIES: Array<"All" | NewsItem["category"]> = [
  "All",
  "Award",
  "Exhibition",
  "Product Launch",
  "Harvest Update",
];

export default function NewsPage() {
  const [filter, setFilter] = useState<"All" | NewsItem["category"]>("All");

  const filtered =
    filter === "All"
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((n) => n.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Press, Exhibitions & Milestones"
        title="News & Latest"
        italicWord="Updates."
        description="Industry awards, international trade fair appearances from Anuga Cologne to Gulfood Dubai and AAHAR New Delhi, and seasonal harvest announcements."
        breadcrumb={[{ label: "News" }]}
        image="/images/jadli/news/innovation-award-2026.jpg"
      />

      <section className="bg-cream py-14 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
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

          <div className="space-y-8">
            {filtered.map((item) => (
              <article
                id={item.id}
                key={item.id}
                className="scroll-mt-28 rounded-3xl bg-white border border-forest/10 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-forest/6 transition-all grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 relative aspect-[16/11] lg:aspect-auto min-h-[260px] bg-cream-soft">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-forest/90 backdrop-blur-sm px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-mango inline-flex items-center gap-1.5">
                    {item.category === "Award" && <Award className="h-3 w-3" />}
                    {item.category}
                  </span>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-semibold text-leaf mb-3">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.date}
                      </span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1.5 text-orange">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                      )}
                    </div>

                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest leading-snug mb-3">
                      {item.title}
                    </h2>
                    <p className="text-sm sm:text-base font-medium text-charcoal/85 mb-4">
                      {item.summary}
                    </p>

                    <div className="space-y-2.5 text-sm text-charcoal/75 leading-relaxed">
                      {item.details.map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-forest/10 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-forest hover:text-orange transition-colors"
                    >
                      Connect With Our Export Team
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
