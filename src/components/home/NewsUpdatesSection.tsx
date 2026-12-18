"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Newspaper } from "lucide-react";
import { NEWS_ITEMS } from "@/data/news";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function NewsUpdatesSection() {
  const featuredNews = NEWS_ITEMS.slice(0, 4);

  return (
    <section className="bg-white py-20 lg:py-28 border-y border-forest/10">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-leaf mb-3">
                <Newspaper className="h-4 w-4" />
                Milestones, Exhibitions &amp; Announcements
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest leading-[1.1]">
                News &amp; Latest{" "}
                <span className="italic font-normal text-orange">Updates.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-cream px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-forest hover:bg-forest hover:text-cream transition-colors"
            >
              <span>All News &amp; Events</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredNews.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <article className="group h-full flex flex-col justify-between rounded-2xl bg-cream/60 border border-forest/10 overflow-hidden hover:bg-cream hover:shadow-xl hover:shadow-forest/8 transition-all duration-300">
                <div>
                  <div className="relative aspect-[16/11] overflow-hidden bg-cream-soft">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-forest/90 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-mango">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-leaf mb-2">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{item.date}</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-forest leading-snug mb-2 group-hover:text-leaf transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-charcoal/75 leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-forest/10 flex items-center justify-between gap-2">
                  {item.location ? (
                    <span className="inline-flex items-center gap-1 text-[11px] text-charcoal/60 truncate">
                      <MapPin className="h-3 w-3 shrink-0 text-orange" />
                      <span className="truncate">{item.location}</span>
                    </span>
                  ) : (
                    <span className="text-[11px] text-charcoal/60">Jadli Foods Press</span>
                  )}
                  <Link
                    href={`/news#${item.id}`}
                    className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-forest hover:text-orange transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
