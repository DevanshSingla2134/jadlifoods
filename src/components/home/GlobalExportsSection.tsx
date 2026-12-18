"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Globe2, ArrowRight, Ship, Plane, PackageCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function GlobalExportsSection() {
  const [selectedRegion, setSelectedRegion] = useState(
    COMPANY_INFO.exportRegions[0]
  );
  const shouldReduce = useReducedMotion();

  // Origin: India hub on our clean stylized world grid (percent coordinates)
  const origin = { x: 67, y: 45 };

  return (
    <section className="bg-white py-20 lg:py-28 border-y border-forest/10 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-leaf mb-3">
                <Globe2 className="h-4 w-4" />
                Star Status Manufacturer Export House
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest leading-[1.1]">
                Indian Excellence.{" "}
                <span className="italic font-normal text-orange">
                  Global Reach.
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <p className="text-sm text-charcoal/80 max-w-md leading-relaxed">
              Serving 450+ satisfied industrial and retail customers across 55+ countries via sea, air, and multimodal cargo—trusted by global beverage &amp; food leaders.
            </p>
          </Reveal>
        </div>

        {/* Interactive Export Map & Region Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Stylized Interactive World Trade Map */}
          <div className="lg:col-span-7 rounded-3xl bg-forest text-cream p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between min-h-[380px] shadow-xl">
            <div className="relative z-10 flex items-center justify-between gap-4 mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-mango">
                  Interactive Trade Corridor Map
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                  55+ Countries • 6 Verified Export Zones
                </h3>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-mango border border-white/15">
                20&apos; FCL &amp; Air Freight Ready
              </span>
            </div>

            {/* Clean Architectural SVG Map */}
            <div className="relative w-full aspect-[16/9] my-2 rounded-2xl bg-forest-deep/70 border border-white/10 overflow-hidden">
              <svg
                viewBox="0 0 100 56"
                className="w-full h-full"
                role="img"
                aria-label="Jadli Foods export corridors from India to Europe, Middle East, North America, Africa, China & Far East"
              >
                {/* Subtle Latitude / Longitude Grid */}
                {[14, 28, 42].map((y) => (
                  <line
                    key={`h-${y}`}
                    x1="0"
                    y1={y}
                    x2="100"
                    y2={y}
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="0.2"
                  />
                ))}
                {[20, 40, 60, 80].map((x) => (
                  <line
                    key={`v-${x}`}
                    x1={x}
                    y1="0"
                    x2={x}
                    y2="56"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="0.2"
                  />
                ))}

                {/* Stylized Continental Silhouettes */}
                <g fill="rgba(248, 245, 236, 0.12)" stroke="rgba(248, 245, 236, 0.18)" strokeWidth="0.2">
                  {/* North America */}
                  <path d="M8,12 L28,10 L32,20 L25,31 L16,32 L12,24 Z" />
                  {/* South America */}
                  <path d="M23,34 L32,36 L34,47 L26,53 L22,43 Z" />
                  {/* Europe */}
                  <path d="M43,12 L58,11 L57,24 L44,25 L42,19 Z" />
                  {/* Africa */}
                  <path d="M43,27 L56,27 L58,40 L51,50 L44,41 Z" />
                  {/* Asia / India */}
                  <path d="M58,12 L88,13 L91,28 L79,36 L70,38 L66,46 L61,35 L57,26 Z" />
                  {/* Australia */}
                  <path d="M77,41 L89,41 L90,50 L78,49 Z" />
                </g>

                {/* Animated Trade Arcs from India */}
                {COMPANY_INFO.exportRegions.map((region) => {
                  const targetX = region.coordinates.x;
                  const targetY = region.coordinates.y * 0.56;
                  const originX = origin.x;
                  const originY = origin.y * 0.56;
                  const midX = (originX + targetX) / 2;
                  const midY = Math.min(originY, targetY) - 8;
                  const isActive = selectedRegion.id === region.id;

                  return (
                    <g key={region.id}>
                      <motion.path
                        d={`M ${originX} ${originY} Q ${midX} ${midY} ${targetX} ${targetY}`}
                        fill="none"
                        stroke={isActive ? "#F5B942" : "rgba(245,185,66,0.35)"}
                        strokeWidth={isActive ? "0.65" : "0.3"}
                        strokeDasharray="1.4 1.1"
                        animate={
                          shouldReduce
                            ? undefined
                            : { strokeDashoffset: [0, -10] }
                        }
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    </g>
                  );
                })}

                {/* Origin Node: India */}
                <circle cx={origin.x} cy={origin.y * 0.56} r="1.5" fill="#E98532" />
                <circle
                  cx={origin.x}
                  cy={origin.y * 0.56}
                  r="3"
                  fill="none"
                  stroke="#F5B942"
                  strokeWidth="0.35"
                  opacity="0.7"
                />

                {/* Interactive Region Nodes */}
                {COMPANY_INFO.exportRegions.map((region) => {
                  const cx = region.coordinates.x;
                  const cy = region.coordinates.y * 0.56;
                  const isActive = selectedRegion.id === region.id;
                  return (
                    <g
                      key={`node-${region.id}`}
                      className="cursor-pointer"
                      onClick={() => setSelectedRegion(region)}
                    >
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isActive ? "2.1" : "1.3"}
                        fill={isActive ? "#F5B942" : "#FFFFFF"}
                      />
                      <circle
                        cx={cx}
                        cy={cy}
                        r="4"
                        fill="transparent"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Selected Region Floating Card */}
              <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-3 sm:left-3 sm:right-3 rounded-xl bg-forest-deep/90 backdrop-blur-md border border-white/15 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="font-serif text-base font-bold text-mango">
                    {selectedRegion.name}
                  </span>
                  <span className="text-[11px] font-medium text-cream/75">
                    {selectedRegion.markets}
                  </span>
                </div>
                <p className="text-xs text-cream/85 leading-relaxed">
                  {selectedRegion.description}
                </p>
              </div>
            </div>

            {/* Region Tabs */}
            <div className="relative z-10 flex flex-wrap gap-2 pt-3">
              {COMPANY_INFO.exportRegions.map((region) => (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    selectedRegion.id === region.id
                      ? "bg-mango text-forest-deep"
                      : "bg-white/10 text-cream/85 hover:bg-white/20"
                  }`}
                >
                  {region.name}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Export Logistics & Notable Client Ecosystem */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="rounded-3xl bg-cream p-6 sm:p-8 border border-forest/10 flex-1 flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-6 shadow-md">
                  <img
                    src="/images/editorial/export-logistics.jpg"
                    alt="215 kg aseptic MS drums and export cartons staged for 20 foot container loading"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <h3 className="font-serif text-2xl font-bold text-forest mb-3">
                  Containerized &amp; Custom Export Solutions
                </h3>
                <p className="text-sm text-charcoal/80 leading-relaxed mb-5">
                  Whether supplying 72–80 aseptic steel drums per 20&apos; FCL, 1,000 canned cartons, or customized private-label shipments, our logistics desk delivers on schedule by sea, air, and cargo.
                </p>

                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="rounded-xl bg-white p-3 border border-forest/10 text-center">
                    <Ship className="h-4 w-4 text-leaf mx-auto mb-1" />
                    <div className="text-xs font-bold text-forest">20&apos; FCL Sea</div>
                  </div>
                  <div className="rounded-xl bg-white p-3 border border-forest/10 text-center">
                    <Plane className="h-4 w-4 text-orange mx-auto mb-1" />
                    <div className="text-xs font-bold text-forest">Air Cargo</div>
                  </div>
                  <div className="rounded-xl bg-white p-3 border border-forest/10 text-center">
                    <PackageCheck className="h-4 w-4 text-forest mx-auto mb-1" />
                    <div className="text-xs font-bold text-forest">Free Samples</div>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-forest/10">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-leaf mb-2.5">
                  Supplying Global Food &amp; Beverage Leaders
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {COMPANY_INFO.notableGlobalClients.map((client) => (
                    <span
                      key={client}
                      className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-forest border border-forest/12"
                    >
                      {client}
                    </span>
                  ))}
                </div>

                <Link
                  href="/exports"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-forest px-6 py-4 text-sm font-semibold text-cream hover:bg-forest-deep transition-colors"
                >
                  <span>Partner With Jadli Foods</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
