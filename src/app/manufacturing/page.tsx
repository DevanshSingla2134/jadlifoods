import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, CheckCircle2, ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PageHero } from "@/components/shared/PageHero";
import { ManufacturingSection } from "@/components/home/ManufacturingSection";

export const metadata: Metadata = {
  title: "Manufacturing & Infrastructure",
  description:
    "Explore Jadli Foods' multi-locational HACCP and FSSC 22000 certified plants in Roorkee (Uttarakhand), Krishnagiri (Tamil Nadu), and Global Farm Fresh Pvt. Ltd. (Chittoor, AP).",
};

export default function ManufacturingPage() {
  const plants = COMPANY_INFO.facilities.filter((f) => f.id !== "head-office");

  const factoryPhotos = [
    { src: "/images/jadli/factory/factory-1.jpg", alt: "Fruit sorting and washing infrastructure" },
    { src: "/images/jadli/factory/factory-2.jpg", alt: "Aseptic filling and sealing section" },
    { src: "/images/jadli/factory/factory-3.jpg", alt: "Stainless steel processing vessels" },
    { src: "/images/jadli/factory/factory-5.jpg", alt: "Automated pulping and refining machinery" },
    { src: "/images/jadli/factory/factory-7.jpg", alt: "Quality supervision and plant floor" },
    { src: "/images/jadli/factory/factory-9.jpg", alt: "Industrial storage and packaging area" },
  ];

  return (
    <>
      <PageHero
        eyebrow="Infrastructure & Processing"
        title="Where Nature Meets"
        italicWord="Technology."
        description="Multi-locational HACCP and FSSC 22000 certified manufacturing facilities embedded in India's premier fruit and vegetable growing regions."
        breadcrumb={[{ label: "Manufacturing" }]}
        image="/images/editorial/manufacturing-hero.jpg"
      />

      <ManufacturingSection />

      {/* Detailed Plant Profiles */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-leaf block mb-2">
              Multi-Locational Footprint
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest">
              Our Production Units Across India
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-16">
            {plants.map((plant) => (
              <div
                key={plant.id}
                className="rounded-3xl bg-white p-7 border border-forest/10 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange">
                    {plant.region}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-forest mt-1 mb-1">
                    {plant.name}
                  </h3>
                  <p className="text-xs font-semibold text-leaf mb-4">
                    {plant.role}
                  </p>

                  <div className="space-y-2.5 text-sm text-charcoal/80 mb-5 pb-5 border-b border-forest/10">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="h-4 w-4 text-orange shrink-0 mt-1" />
                      <span>{plant.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 text-leaf shrink-0" />
                      <span>{plant.phone}</span>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {plant.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs text-charcoal/80 leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-leaf shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-forest/10">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-forest hover:text-orange transition-colors"
                  >
                    Schedule Plant Audit / Enquiry
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Authentic Factory Photographs */}
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest mb-6">
              Inside Our Manufacturing Facilities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {factoryPhotos.map((photo) => (
                <div
                  key={photo.src}
                  className="aspect-[16/11] rounded-2xl overflow-hidden border border-forest/10 bg-white shadow-sm"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
