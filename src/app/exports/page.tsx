import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Package, Ship, FileCheck2, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { GlobalExportsSection } from "@/components/home/GlobalExportsSection";

export const metadata: Metadata = {
  title: "Global Exports & Distribution",
  description:
    "Star Status Manufacturer Export House exporting fruit pulps, concentrates, IQF products, and Mansa FMCG to 55+ countries across Europe, Middle East, North America, Africa & Far East.",
};

export default function ExportsPage() {
  const containerSpecs = [
    {
      format: "215 kg Aseptic Bag in MS Drum",
      products: "Alphonso, Totapuri Mango Pulp, Guava, Litchi, Apricot, Banana Puree",
      loadability: "72 – 80 Drums / 20' FCL",
    },
    {
      format: "228 kg Aseptic Bag in MS Drum",
      products: "Totapuri Mango Concentrate (28° Brix) & Tomato Paste (28° Brix)",
      loadability: "80 Drums / 20' FCL",
    },
    {
      format: "55 kg PP Liner Bag in HDPE Drum",
      products: "Tamarind Concentrate (65° Brix)",
      loadability: "378 Drums / 20' FCL",
    },
    {
      format: "6 Cans × 3.1 kg / Carton",
      products: "Canned Mango Pulps, Guava Pulp, Fruit Cocktail, Murabbas & Saag",
      loadability: "1,000 Cartons / 20' FCL",
    },
    {
      format: "4 Cans × 5.25 kg / Carton",
      products: "Foodservice Fruit Pulps & Purees",
      loadability: "900 Cartons / 20' FCL",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Global Trade & Logistics"
        title="Indian Excellence."
        italicWord="Global Reach."
        description="A Government of India recognized Star Status Manufacturer Export House delivering consistent quality to 450+ industrial and retail customers across 55+ countries."
        breadcrumb={[{ label: "Exports" }]}
        image="/images/editorial/export-logistics.jpg"
      />

      <GlobalExportsSection />

      {/* Containerization & Export Services */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-leaf block mb-2">
              20&apos; FCL Loadability &amp; Buyer Policies
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest">
              Standard Export Packaging Matrix
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl bg-white border border-forest/10 shadow-sm mb-14">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-forest text-cream text-xs uppercase tracking-[0.16em]">
                  <th className="py-4 px-6">Packaging Format</th>
                  <th className="py-4 px-6">Applicable Products</th>
                  <th className="py-4 px-6">20&apos; FCL Container Capacity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest/10 text-sm">
                {containerSpecs.map((row) => (
                  <tr key={row.format} className="hover:bg-cream/60 transition-colors">
                    <td className="py-4 px-6 font-bold text-forest">{row.format}</td>
                    <td className="py-4 px-6 text-charcoal/80">{row.products}</td>
                    <td className="py-4 px-6 font-semibold text-orange">{row.loadability}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white p-6 border border-forest/10">
              <Package className="h-6 w-6 text-orange mb-3" />
              <h3 className="font-serif text-xl font-bold text-forest mb-2">
                Free Evaluation Samples
              </h3>
              <p className="text-sm text-charcoal/75 leading-relaxed">
                We provide product evaluation samples to qualified international buyers and R&amp;D formulation teams prior to bulk contracting.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 border border-forest/10">
              <Ship className="h-6 w-6 text-leaf mb-3" />
              <h3 className="font-serif text-xl font-bold text-forest mb-2">
                Private Label &amp; Custom Packing
              </h3>
              <p className="text-sm text-charcoal/75 leading-relaxed">
                Beyond our flagship Mansa brand, we manufacture and pack under custom private labels for global supermarket and HORECA importers.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 border border-forest/10">
              <FileCheck2 className="h-6 w-6 text-forest mb-3" />
              <h3 className="font-serif text-xl font-bold text-forest mb-2">
                Air, Sea &amp; Cargo Dispatch
              </h3>
              <p className="text-sm text-charcoal/75 leading-relaxed">
                On-time shipments backed by complete APEDA, FSSC 22000, Halal, Kosher, and phytosanitary export documentation.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-forest px-8 py-4 text-sm font-bold text-cream shadow-lg hover:bg-forest-deep transition-colors"
            >
              <span>Request Export Quotation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
