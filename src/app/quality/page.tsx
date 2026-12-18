import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Microscope, CheckCircle2, ArrowRight } from "lucide-react";
import { INDUSTRY_ASSOCIATIONS } from "@/data/certifications";
import { PageHero } from "@/components/shared/PageHero";
import { CertificationsSection } from "@/components/home/CertificationsSection";

export const metadata: Metadata = {
  title: "Quality & Certifications",
  description:
    "Jadli Foods is FSSC 22000, ISO 22000, multi-locational HACCP, US FDA, FSSAI, APEDA, Halal India, Kosher, Sedex, USDA Organic & India Organic certified.",
};

export default function QualityPage() {
  const qualityPillars = [
    {
      title: "Farm & Orchard Inspection",
      detail:
        "Agronomists monitor fruit maturity and guide partner farmers across 10 agro-belts to ensure pesticide-free, peak-Brix raw material harvests.",
    },
    {
      title: "Multi-Stage Washing & Sorting",
      detail:
        "Automated grading, controlled ripening chambers, and hygienic washing lines eliminate blemishes and foreign matter before extraction.",
    },
    {
      title: "Analytical & Chemical Testing",
      detail:
        "In-house quality analysts verify T.S.S. (°Brix), Acidity (% as Citric Acid), pH, Bostwick consistency, and fine 1/32\" or 1/48\" sieve filtration.",
    },
    {
      title: "Microbiological Verification",
      detail:
        "Strict batch release checks verify zero Coliform, zero E. Coli, zero Salmonella/Pathogens, and ultra-low TPC/Yeast/Mould counts.",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Quality Assurance & Compliance"
        title="Quality Is Not a Promise."
        italicWord="It's Our Standard."
        description="Every batch undergoes a multi-tier quality protocol from farm cultivation to aseptic drum, OTS can, IQF carton, and Mansa retail dispatch."
        breadcrumb={[{ label: "Quality & Certifications" }]}
        image="/images/editorial/manufacturing-hero.jpg"
      />

      <CertificationsSection />

      {/* Multi-Tier Quality Protocol */}
      <section className="bg-white py-20 border-t border-forest/10">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-leaf">
                <Microscope className="h-4 w-4" />
                Multi-Tier Quality Protocol
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest leading-tight">
                Controlled From Orchard Soil to Export Container
              </h2>
              <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                Quality assurance at Jadli Foods is led by dedicated food technologists, microbiologists, and quality controllers operating across both North and South India processing facilities.
              </p>

              <div className="space-y-4">
                {qualityPillars.map((p) => (
                  <div
                    key={p.title}
                    className="rounded-2xl bg-cream p-5 border border-forest/10"
                  >
                    <h3 className="font-serif text-lg font-bold text-forest mb-1 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-leaf shrink-0" />
                      {p.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/75 leading-relaxed pl-6">
                      {p.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-3xl bg-forest text-cream p-8 shadow-xl">
                <h3 className="font-serif text-2xl font-bold text-white mb-3">
                  Industry Memberships &amp; Trade Councils
                </h3>
                <p className="text-sm text-cream/80 leading-relaxed mb-6">
                  Active member of India&apos;s premier export promotion and industrial commerce bodies, maintaining transparent compliance across domestic and global markets.
                </p>
                <div className="flex flex-wrap gap-2.5 mb-8">
                  {INDUSTRY_ASSOCIATIONS.map((org) => (
                    <span
                      key={org}
                      className="rounded-full bg-white/10 border border-white/20 px-4 py-2 text-xs font-bold tracking-wider text-mango"
                    >
                      {org}
                    </span>
                  ))}
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 rounded-full bg-mango px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-forest-deep hover:bg-white transition-colors"
                >
                  Request Certificates &amp; COA Samples
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
