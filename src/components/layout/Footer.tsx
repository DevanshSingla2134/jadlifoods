import React from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  FileDown,
  Award,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PRODUCT_CATEGORIES } from "@/data/products";

export function Footer() {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Jadli Foods", href: "/about" },
    { label: "Manufacturing", href: "/manufacturing" },
    { label: "Quality & Certifications", href: "/quality" },
    { label: "Global Exports", href: "/exports" },
    { label: "News & Awards", href: "/news" },
    { label: "Visual Gallery", href: "/gallery" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <footer className="bg-forest text-cream relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-leaf/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-mango/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 pt-16 pb-10">
        {/* Top Brand + Export CTA Strip */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 border-b border-white/12">
          <div className="max-w-xl">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="rounded-xl bg-white px-3 py-1.5 shadow-sm">
                <img
                  src="/images/jadli/site/logo.png"
                  alt="Jadli Foods (India) Pvt. Ltd."
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-white">
                  {COMPANY_INFO.name}
                </h3>
                <p className="text-xs uppercase tracking-[0.18em] text-mango font-semibold">
                  Star Status Manufacturer Export House • Est. 1999
                </p>
              </div>
            </div>
            <p className="text-sm text-cream/80 leading-relaxed">
              FSSC 22000 & multi-locational HACCP certified Indian manufacturer and exporter of tropical fruit pulps, concentrates, IQF dices, and Mansa consumer FMCG delicacies across 55+ countries.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={COMPANY_INFO.catalogues.international}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-5 py-3 text-xs font-semibold tracking-wide text-cream hover:bg-white/15 transition-colors"
            >
              <FileDown className="h-4 w-4 text-mango" />
              International Catalogue
            </a>
            <a
              href={COMPANY_INFO.catalogues.mansa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-5 py-3 text-xs font-semibold tracking-wide text-cream hover:bg-white/15 transition-colors"
            >
              <FileDown className="h-4 w-4 text-mango" />
              Mansa HORECA Catalogue
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-mango px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-forest-deep hover:bg-white transition-colors"
            >
              Partner With Us
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Multi-Column Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-12 border-b border-white/12">
          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-mango mb-5">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/80 hover:text-mango transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-mango mb-5">
              Product Portfolio
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.id}`}
                    className="text-cream/80 hover:text-mango transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Units */}
          <div className="lg:col-span-5 space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-mango mb-5">
              Head Office & Manufacturing Hubs
            </h4>

            <div className="space-y-3 text-sm text-cream/85">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-mango shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-white">Head Office (New Delhi):</span>{" "}
                  219, R. G. Complex-II, Plot No. 5, Sector-14, Rohini, Delhi-110085 (India)
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-leaf shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-white">Plants:</span>{" "}
                  Bhagwanpur (Roorkee, Uttarakhand) • Krishnagiri (Tamil Nadu) • Global Farm Fresh Pvt. Ltd. (Chittoor, Andhra Pradesh)
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
                <a
                  href={COMPANY_INFO.phones.headOfficeTelHref}
                  className="inline-flex items-center gap-2 text-cream hover:text-mango transition-colors"
                >
                  <Phone className="h-4 w-4 text-mango" />
                  {COMPANY_INFO.phones.headOffice}
                </a>
                <a
                  href={COMPANY_INFO.phones.mobileHref}
                  className="inline-flex items-center gap-2 text-cream hover:text-mango transition-colors"
                >
                  <Phone className="h-4 w-4 text-mango" />
                  {COMPANY_INFO.phones.mobile}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <a
                  href={`mailto:${COMPANY_INFO.emails.primary}`}
                  className="inline-flex items-center gap-2 text-cream hover:text-mango transition-colors"
                >
                  <Mail className="h-4 w-4 text-mango" />
                  {COMPANY_INFO.emails.primary}
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.emails.export}`}
                  className="inline-flex items-center gap-2 text-cream/80 hover:text-mango transition-colors text-xs"
                >
                  Export Desk: {COMPANY_INFO.emails.export}
                </a>
              </div>
            </div>

            {/* Socials */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              {[
                { label: "LinkedIn", href: COMPANY_INFO.socials.linkedin },
                { label: "Instagram", href: COMPANY_INFO.socials.instagram },
                { label: "Facebook", href: COMPANY_INFO.socials.facebook },
                { label: "X / Twitter", href: COMPANY_INFO.socials.twitter },
                { label: "WhatsApp", href: COMPANY_INFO.phones.whatsappHref },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-cream/85 hover:border-mango hover:text-mango transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/65">
          <p>
            © {new Date().getFullYear()} Jadli Foods (India) Pvt. Ltd. All rights reserved.
          </p>
          <div className="inline-flex items-center gap-2 text-cream/75">
            <Award className="h-3.5 w-3.5 text-mango" />
            <span>FSSC 22000 • ISO 22000 / HACCP • US FDA • APEDA • Kosher • Halal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
