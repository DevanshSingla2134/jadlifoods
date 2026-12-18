"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Award, ArrowRight } from "lucide-react";
import { CERTIFICATIONS, RECOGNITIONS } from "@/data/certifications";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function CertificationsSection() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-leaf mb-3">
                <ShieldCheck className="h-4 w-4" />
                Verified Food Safety &amp; Global Accreditations
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest leading-[1.1]">
                Quality Is Not a Promise.{" "}
                <span className="italic font-normal text-orange">
                  It&apos;s Our Standard.
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <div className="space-y-2 max-w-md">
              <p className="text-sm text-charcoal/80 leading-relaxed">
                Audited by leading international certification bodies including URS (UK), TÜV SÜD (Germany), and STAR-K (USA) to meet strict import requirements worldwide.
              </p>
              <Link
                href="/quality"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-forest hover:text-leaf transition-colors"
              >
                <span>View Full Quality &amp; Lab Protocol</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Certification Logos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-14">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.04}>
              <div className="group h-full rounded-2xl bg-white p-5 border border-forest/10 hover:border-forest/35 hover:shadow-xl hover:shadow-forest/8 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="h-20 w-full rounded-xl bg-cream/60 border border-forest/5 flex items-center justify-center p-3 mb-4 group-hover:bg-white transition-colors">
                    <img
                      src={cert.logo}
                      alt={cert.name}
                      loading="lazy"
                      className="max-h-14 max-w-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-leaf">
                    {cert.issuer}
                  </span>
                  <h3 className="font-serif text-base font-bold text-forest mt-1 mb-2">
                    {cert.shortName}
                  </h3>
                  <p className="text-xs text-charcoal/70 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Verified Awards & Government Recognitions Strip */}
        <div className="rounded-3xl bg-white border border-forest/12 p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-orange mb-6">
            <Award className="h-4 w-4" />
            Government &amp; Industry Recognitions
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {RECOGNITIONS.map((rec) => (
              <div
                key={rec.title}
                className="border-l-2 border-mango pl-4 space-y-1"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-leaf">
                  {rec.authority}
                </p>
                <h4 className="font-serif text-base font-bold text-forest">
                  {rec.title}
                </h4>
                <p className="text-xs text-charcoal/70 leading-relaxed">
                  {rec.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
