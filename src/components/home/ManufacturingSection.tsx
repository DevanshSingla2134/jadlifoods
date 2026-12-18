"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Factory, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { Reveal, ImageReveal } from "@/components/motion/MotionPrimitives";

export function ManufacturingSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="bg-forest text-cream py-20 lg:py-28 relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-mango mb-3">
                <Factory className="h-4 w-4" />
                Manufacturing Excellence
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.1]">
                Where Nature Meets{" "}
                <span className="italic font-normal text-mango">
                  Technology.
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <Link
              href="/manufacturing"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-mango hover:text-forest-deep hover:border-mango transition-all"
            >
              <span>Explore Our Facilities</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Wide Cinematic Factory Showcase + Capacity Callouts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          <div className="lg:col-span-8">
            <ImageReveal className="h-full">
              <div className="relative h-full min-h-[340px] sm:min-h-[420px] rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
                <img
                  src="/images/editorial/manufacturing-hero.jpg"
                  alt="Jadli Foods aseptic processing facility and stainless steel double-effect evaporators"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-mango mb-1">
                      Multi-Locational HACCP Infrastructure
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                      20 MT/Hr Pulping • 8 MT/Hr Evaporation
                    </h3>
                  </div>
                  <div className="flex gap-3">
                    <div className="rounded-xl bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2.5 text-center">
                      <div className="font-serif text-xl font-bold text-mango">3</div>
                      <div className="text-[10px] uppercase tracking-wider text-cream/85">
                        Production Units
                      </div>
                    </div>
                    <div className="rounded-xl bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2.5 text-center">
                      <div className="font-serif text-xl font-bold text-mango">1/48&quot;</div>
                      <div className="text-[10px] uppercase tracking-wider text-cream/85">
                        Fine Mesh Sieving
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ImageReveal>
          </div>

          {/* Right Alternating Plant Photos & Highlights */}
          <div className="lg:col-span-4 flex flex-col gap-5 justify-between">
            <div className="rounded-2xl bg-white/6 border border-white/12 p-6 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-mango">
                  North &amp; South India Presence
                </span>
                <h4 className="font-serif text-xl font-bold text-white mt-1.5 mb-3">
                  Strategic Agro-Belt Plants
                </h4>
                <ul className="space-y-2.5 text-sm text-cream/85">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-mango shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Roorkee, Uttarakhand:</strong>{" "}
                      Jams, pickles, chutneys, sauces, squashes &amp; canned range
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-mango shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Krishnagiri, Tamil Nadu:</strong>{" "}
                      Aseptic pulps, Mix Flow Double-Effect concentrates &amp; IQF
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-mango shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Chittoor, Andhra Pradesh:</strong>{" "}
                      Global Farm Fresh Pvt. Ltd. subsidiary unit
                    </span>
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-white/10">
                <div className="aspect-[16/10] rounded-xl overflow-hidden">
                  <img
                    src="/images/jadli/factory/factory-1.jpg"
                    alt="Jadli Foods processing equipment"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[16/10] rounded-xl overflow-hidden">
                  <img
                    src="/images/jadli/factory/factory-2.jpg"
                    alt="Sterile filling and canning facility"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 6-Stage Manufacturing Storytelling */}
        <div className="rounded-3xl bg-forest-deep/70 border border-white/10 p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                End-to-End Processing Discipline
              </h3>
              <p className="text-sm text-cream/75 mt-1">
                Every batch is supervised by food technologists, agronomists, and quality analysts from orchard to container.
              </p>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-mango">
              Step {COMPANY_INFO.manufacturingSteps[activeStep].step} of 06
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMPANY_INFO.manufacturingSteps.map((stage, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white text-charcoal border-mango shadow-xl"
                      : "bg-white/5 text-cream border-white/10 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`font-serif text-2xl font-bold ${
                        isSelected ? "text-orange" : "text-mango"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isSelected ? "bg-forest" : "bg-white/30"
                      }`}
                    />
                  </div>
                  <h4
                    className={`font-serif text-lg font-bold mb-2 ${
                      isSelected ? "text-forest" : "text-white"
                    }`}
                  >
                    {stage.title}
                  </h4>
                  <p
                    className={`text-xs leading-relaxed ${
                      isSelected ? "text-charcoal/80" : "text-cream/75"
                    }`}
                  >
                    {stage.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
