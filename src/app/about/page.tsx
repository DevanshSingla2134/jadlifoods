import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sprout, Users, HeartHandshake, MapPin, Play } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PageHero } from "@/components/shared/PageHero";
import { AboutIntroSection } from "@/components/home/AboutIntroSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded in 1999 by Mr. R. N. Jadli, Jadli Foods (India) Pvt. Ltd. is a Star Status Manufacturer Export House serving 450+ global customers across 55+ countries.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story & Heritage"
        title="Rooted in Nature."
        italicWord="Trusted Worldwide."
        description="Established in 1999 as a private limited company led by veteran food technologist Mr. R. N. Jadli, Jadli Foods unites India's finest orchards with international food safety."
        breadcrumb={[{ label: "About Us" }]}
        image="/images/editorial/orchard-harvest.jpg"
      />

      <AboutIntroSection />

      {/* Leadership & Core Values */}
      <section className="bg-white py-20 border-y border-forest/10">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-leaf">
                <Users className="h-4 w-4" />
                Leadership &amp; Technocrat Team
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest leading-tight">
                Guided by Food Technologists &amp; Agronomists
              </h2>
              <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                Jadli Foods was founded by food technocrats and analytical experts who understand every stage of food science—from orchard soil health and fruit maturity indexing to aseptic sterilization and international containerization.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-cream p-5 border border-forest/10">
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-orange mb-1">
                    Managing Director &amp; CEO
                  </div>
                  <h3 className="font-serif text-xl font-bold text-forest mb-2">
                    {COMPANY_INFO.leadership.mdCeo}
                  </h3>
                  <p className="text-xs text-charcoal/75 leading-relaxed">
                    {COMPANY_INFO.leadership.mdBio}
                  </p>
                </div>

                <div className="rounded-2xl bg-cream p-5 border border-forest/10">
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-leaf mb-1">
                    Director
                  </div>
                  <h3 className="font-serif text-xl font-bold text-forest mb-2">
                    {COMPANY_INFO.leadership.director}
                  </h3>
                  <p className="text-xs text-charcoal/75 leading-relaxed">
                    {COMPANY_INFO.leadership.directorBio}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-forest text-cream p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-mango mb-3">
                  <HeartHandshake className="h-4 w-4" />
                  Our Four Core Moral Pillars
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {COMPANY_INFO.coreValues.map((val) => (
                    <div
                      key={val}
                      className="rounded-xl bg-white/10 border border-white/15 px-3 py-2.5 text-center font-serif text-sm font-semibold text-white"
                    >
                      {val}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sourcing Regions Across India */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-leaf">
                <Sprout className="h-4 w-4" />
                Farm-Level Sourcing Network
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest leading-tight">
                3,000+ Farmers Across 10 Iconic Indian Belts
              </h2>
              <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                In every growing region, Jadli Foods&apos; agronomists and analysts work directly alongside partner farmers to guide harvest timing and ensure pesticide-free, peak-Brix raw materials.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COMPANY_INFO.sourcingRegions.map((item) => (
                  <div
                    key={item.region}
                    className="flex items-start gap-3 rounded-xl bg-cream p-3.5 border border-forest/10"
                  >
                    <MapPin className="h-4 w-4 text-orange shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-forest">
                        {item.region}
                      </div>
                      <div className="text-xs text-charcoal/70">
                        {item.specialty}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={COMPANY_INFO.socials.youtubeIntro}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-forest transition-colors"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Watch Company Intro Video
                </a>
                <Link
                  href="/manufacturing"
                  className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-forest hover:border-forest transition-colors"
                >
                  Tour Our Plants
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseSection />
    </>
  );
}
