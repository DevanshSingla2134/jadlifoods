import React from "react";
import type { Metadata } from "next";
import { MapPin, Phone, Mail, ExternalLink, MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PageHero } from "@/components/shared/PageHero";
import { EnquiryForm } from "@/components/shared/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Jadli Foods (India) Pvt. Ltd. in New Delhi, Roorkee, Krishnagiri, and Chittoor for fruit pulps, concentrates, IQF dices, and Mansa FMCG enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Global & Domestic Commercial Desk"
        title="Let's Build Something"
        italicWord="Great Together."
        description="Connect with our corporate headquarters in New Delhi or our processing facilities in Uttarakhand, Tamil Nadu, and Andhra Pradesh."
        breadcrumb={[{ label: "Contact Us" }]}
        image="/images/editorial/export-logistics.jpg"
      />

      <section className="bg-cream py-14 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
            {/* Enquiry Form */}
            <div className="lg:col-span-7 rounded-3xl bg-white p-6 sm:p-8 lg:p-10 border border-forest/10 shadow-lg">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest mb-2">
                Submit a Business Enquiry
              </h2>
              <p className="text-sm text-charcoal/75 mb-6">
                Fill in the details below for bulk quotations, 20&apos; FCL export schedules, private-label packing, or free sample evaluation.
              </p>
              <EnquiryForm />
            </div>

            {/* Direct Contact Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-forest text-cream p-7 shadow-xl space-y-5">
                <h3 className="font-serif text-2xl font-bold text-white">
                  Direct Communication Lines
                </h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-mango shrink-0 mt-1" />
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-mango">
                        Head Office Landline
                      </div>
                      <a
                        href={COMPANY_INFO.phones.headOfficeTelHref}
                        className="text-white hover:text-mango transition-colors font-medium"
                      >
                        {COMPANY_INFO.phones.headOffice}
                      </a>
                      <div className="text-xs text-cream/70 mt-0.5">
                        Fax: {COMPANY_INFO.phones.fax}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle className="h-4 w-4 text-mango shrink-0 mt-1" />
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-mango">
                        Mobile &amp; WhatsApp Export Line
                      </div>
                      <a
                        href={COMPANY_INFO.phones.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-mango transition-colors font-medium"
                      >
                        {COMPANY_INFO.phones.mobile} (Chat on WhatsApp)
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 text-mango shrink-0 mt-1" />
                    <div className="space-y-1">
                      <div className="text-xs font-bold uppercase tracking-wider text-mango">
                        Official Emails
                      </div>
                      <a
                        href={`mailto:${COMPANY_INFO.emails.primary}`}
                        className="block text-white hover:text-mango font-semibold"
                      >
                        {COMPANY_INFO.emails.primary}
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.emails.export}`}
                        className="block text-cream/85 hover:text-mango text-xs"
                      >
                        Export Desk: {COMPANY_INFO.emails.export}
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.emails.commercial}`}
                        className="block text-cream/85 hover:text-mango text-xs"
                      >
                        Domestic Sales: {COMPANY_INFO.emails.commercial}
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.emails.info}`}
                        className="block text-cream/85 hover:text-mango text-xs"
                      >
                        General Info: {COMPANY_INFO.emails.info}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* All 4 Verified Offices & Factories */}
          <div>
            <h2 className="font-serif text-3xl font-bold text-forest mb-8">
              Head Office &amp; Processing Units
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {COMPANY_INFO.facilities.map((fac) => (
                <div
                  key={fac.id}
                  className="rounded-2xl bg-white p-6 border border-forest/10 flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-orange">
                      {fac.region}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-forest mt-1 mb-1">
                      {fac.name}
                    </h3>
                    <p className="text-xs text-leaf font-semibold mb-3">
                      {fac.role}
                    </p>
                    <p className="text-xs text-charcoal/80 leading-relaxed mb-3 flex items-start gap-2">
                      <MapPin className="h-3.5 w-3.5 text-orange shrink-0 mt-0.5" />
                      <span>{fac.address}</span>
                    </p>
                    <p className="text-xs font-medium text-forest mb-4">
                      Tel: {fac.phone}
                    </p>
                  </div>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${fac.mapQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-forest hover:text-orange transition-colors pt-3 border-t border-forest/10"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
