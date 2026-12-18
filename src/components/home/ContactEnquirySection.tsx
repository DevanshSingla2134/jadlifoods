"use client";

import React from "react";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { EnquiryForm } from "@/components/shared/EnquiryForm";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function ContactEnquirySection() {
  return (
    <section
      id="contact-enquiry"
      className="bg-white py-20 lg:py-28 border-t border-forest/10"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-leaf">
                <MessageSquare className="h-4 w-4" />
                Business &amp; Export Enquiries
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest leading-[1.1]">
                Let&apos;s Build Something{" "}
                <span className="italic font-normal text-orange">
                  Great Together.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                Looking for bulk aseptic fruit pulps, 28° Brix concentrates, IQF fruit dices, or Mansa FMCG distribution? Reach out to our New Delhi headquarters for sample dispatches, technical datasheets, and 20&apos; FCL export quotations.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-2xl bg-cream p-6 border border-forest/10 space-y-4">
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-orange shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-forest">
                      Corporate Headquarters
                    </div>
                    <p className="text-sm text-charcoal/80 mt-0.5">
                      {COMPANY_INFO.facilities[0].address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="h-5 w-5 text-leaf shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-forest">
                      Direct Telephone &amp; WhatsApp
                    </div>
                    <div className="flex flex-col text-sm">
                      <a
                        href={COMPANY_INFO.phones.headOfficeTelHref}
                        className="text-charcoal hover:text-forest font-medium"
                      >
                        Head Office: {COMPANY_INFO.phones.headOffice}
                      </a>
                      <a
                        href={COMPANY_INFO.phones.mobileHref}
                        className="text-charcoal hover:text-forest font-medium"
                      >
                        Export Mobile: {COMPANY_INFO.phones.mobile}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="h-5 w-5 text-mango shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-forest">
                      Business Email Desks
                    </div>
                    <div className="flex flex-col text-sm">
                      <a
                        href={`mailto:${COMPANY_INFO.emails.primary}`}
                        className="text-forest font-semibold hover:underline"
                      >
                        {COMPANY_INFO.emails.primary}
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.emails.export}`}
                        className="text-charcoal/80 hover:text-forest"
                      >
                        Export: {COMPANY_INFO.emails.export}
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.emails.commercial}`}
                        className="text-charcoal/80 hover:text-forest"
                      >
                        Domestic: {COMPANY_INFO.emails.commercial}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-3xl bg-cream p-6 sm:p-8 lg:p-10 border border-forest/12 shadow-xl shadow-forest/5">
                <h3 className="font-serif text-2xl font-bold text-forest mb-2">
                  Send Us Your Requirement
                </h3>
                <p className="text-sm text-charcoal/70 mb-6">
                  All fields marked with * are required. Our team responds promptly to both domestic and international enquiries.
                </p>
                <EnquiryForm />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
