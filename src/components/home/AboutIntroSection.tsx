"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Play, Sprout, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import {
  Reveal,
  ImageReveal,
  AnimatedStat,
} from "@/components/motion/MotionPrimitives";

export function AboutIntroSection() {
  return (
    <section
      id="company-intro"
      className="relative bg-cream py-20 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Asymmetrical Editorial Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column — Editorial Story */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-leaf">
                <Sprout className="h-4 w-4" />
                Heritage & Expertise Since 1999
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] text-forest">
                Rooted in Nature. Driven by Quality.{" "}
                <span className="italic font-normal text-orange">
                  Trusted Worldwide.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-base sm:text-lg text-charcoal/85 leading-relaxed">
                Founded in 1999 by veteran food technologist{" "}
                <strong className="font-semibold text-forest">
                  {COMPANY_INFO.leadership.mdCeo}
                </strong>
                , Jadli Foods (India) Pvt. Ltd. has evolved into one of India&apos;s
                most respected Star Status Manufacturer Export Houses—bridging
                India&apos;s richest agricultural belts with global food,
                beverage, dairy, and retail brands.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-sm sm:text-base text-charcoal/75 leading-relaxed">
                From our corporate headquarters in New Delhi and multi-locational
                HACCP &amp; FSSC 22000 certified units in{" "}
                <strong className="font-medium text-charcoal">
                  Roorkee (Uttarakhand)
                </strong>
                ,{" "}
                <strong className="font-medium text-charcoal">
                  Krishnagiri (Tamil Nadu)
                </strong>
                , and{" "}
                <strong className="font-medium text-charcoal">
                  Chittoor (Andhra Pradesh)
                </strong>
                , our food technologists and agronomists oversee every stage from
                orchard harvest to aseptic drum, OTS can, IQF carton, and Mansa
                consumer pack.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "Direct sourcing across 10 Indian agro-belts",
                  "20 MT/hr pulping & 8 MT/hr evaporator lines",
                  "Flagship Mansa FMCG & custom private-label packing",
                  "Guided by Dignity, Trust, Respect & Fair Practice",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-charcoal/85"
                  >
                    <CheckCircle2 className="h-4 w-4 text-leaf shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-cream hover:bg-forest-deep transition-colors"
                >
                  <span>Explore Our Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={COMPANY_INFO.socials.youtubeIntro}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-forest/20 bg-white px-6 py-3.5 text-sm font-semibold text-forest hover:border-forest transition-colors"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange/15 text-orange">
                    <Play className="h-3 w-3 fill-current ml-0.5" />
                  </span>
                  <span>Watch 7-Min Intro Video</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column — Orchard & Craft Visual */}
          <div className="lg:col-span-6 relative">
            <ImageReveal>
              <div className="relative aspect-[4/4.4] sm:aspect-[4/3.8] rounded-2xl overflow-hidden shadow-2xl shadow-forest/10">
                <img
                  src="/images/editorial/orchard-harvest.jpg"
                  alt="Partner mango orchards across India's premier fruit belts"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-cream/95 backdrop-blur-md p-5 border border-white/60 shadow-lg">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-leaf mb-1">
                    Verified Sourcing Footprint
                  </p>
                  <p className="font-serif text-lg font-bold text-forest mb-1">
                    10 Premier Agricultural Belts Across India
                  </p>
                  <p className="text-xs text-charcoal/75 leading-relaxed">
                    Ratnagiri • Mysore • South Gujarat • Krishnagiri • Chittoor • Shimla • Jammu &amp; Kashmir • Meerut • Lucknow • Assam
                  </p>
                </div>
              </div>
            </ImageReveal>
          </div>
        </div>

        {/* Verified Animated Statistics Grid */}
        <div className="mt-16 lg:mt-24 rounded-3xl bg-forest text-cream p-8 sm:p-10 lg:p-12 shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {COMPANY_INFO.stats.map((stat, idx) => (
              <Reveal
                key={stat.label}
                delay={idx * 0.08}
                className="pt-6 sm:pt-0 sm:pl-6 first:pt-0 first:pl-0"
              >
                <div className="font-serif text-4xl sm:text-5xl font-bold text-mango mb-2">
                  <AnimatedStat
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    isYear={stat.isYear}
                  />
                </div>
                <div className="text-sm font-bold uppercase tracking-[0.14em] text-white mb-1.5">
                  {stat.label}
                </div>
                <p className="text-xs text-cream/75 leading-relaxed">
                  {stat.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
