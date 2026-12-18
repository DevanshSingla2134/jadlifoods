"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Phone,
  Mail,
  FileDown,
  Sparkles,
} from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { COMPANY_INFO } from "@/data/company";
import { useQuoteModal } from "./QuoteContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products", hasMega: true },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Quality & Certifications", href: "/quality" },
  { label: "Exports", href: "/exports" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { openQuote } = useQuoteModal();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpenPath, setMegaOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const megaTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const megaOpen = megaOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;
  const setMegaOpen = (open: boolean) => setMegaOpenPath(open ? pathname : null);
  const setMobileOpen = (open: boolean) => setMobileOpenPath(open ? pathname : null);

  const isHeroPage = pathname === "/";
  const isTransparent = isHeroPage && !scrolled && !megaOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleMegaEnter = () => {
    if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current);
    setMegaOpen(true);
  };

  const handleMegaLeave = () => {
    megaTimeoutRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 140);
  };

  const industrialCategories = PRODUCT_CATEGORIES.filter(
    (c) => c.segment === "Industrial & Export" || c.segment === "Both"
  );
  const fmcgCategories = PRODUCT_CATEGORIES.filter(
    (c) => c.segment === "Mansa FMCG"
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isTransparent
          ? "bg-gradient-to-b from-forest-deep/75 via-forest-deep/35 to-transparent text-white py-4"
          : "bg-cream/95 backdrop-blur-md text-forest border-b border-forest/10 shadow-[0_6px_30px_rgba(22,61,42,0.06)] py-2.5"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 shrink-0 focus:outline-none"
            aria-label="Jadli Foods Home"
          >
            <div
              className={`flex items-center justify-center rounded-xl px-2.5 py-1.5 transition-all duration-300 ${
                isTransparent
                  ? "bg-white/95 shadow-md"
                  : "bg-white border border-forest/10 shadow-xs"
              }`}
            >
              <img
                src="/images/jadli/site/logo.png"
                alt="Jadli Foods (India) Pvt. Ltd."
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </div>
            <div className="hidden xl:flex flex-col leading-tight">
              <span
                className={`font-serif text-sm font-bold tracking-tight ${
                  isTransparent ? "text-white" : "text-forest"
                }`}
              >
                Jadli Foods
              </span>
              <span
                className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                  isTransparent ? "text-mango" : "text-leaf"
                }`}
              >
                Since 1999
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.hasMega) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={handleMegaEnter}
                    onMouseLeave={handleMegaLeave}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMegaOpen(false)}
                      className={`group relative inline-flex items-center gap-1 px-2.5 xl:px-3 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                        isTransparent
                          ? "text-white/95 hover:text-mango"
                          : isActive
                          ? "text-forest font-semibold"
                          : "text-charcoal/85 hover:text-forest"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          megaOpen ? "rotate-180" : ""
                        }`}
                      />
                      <span
                        className={`absolute bottom-1 left-2.5 right-2.5 h-[1.5px] origin-left transition-transform duration-300 ${
                          isTransparent ? "bg-mango" : "bg-forest"
                        } ${
                          isActive || megaOpen
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative inline-flex items-center px-2.5 xl:px-3 py-2 text-[13px] font-medium tracking-wide whitespace-nowrap transition-colors ${
                    isTransparent
                      ? "text-white/95 hover:text-mango"
                      : isActive
                      ? "text-forest font-semibold"
                      : "text-charcoal/85 hover:text-forest"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-1 left-2.5 right-2.5 h-[1.5px] origin-left transition-transform duration-300 ${
                      isTransparent ? "bg-mango" : "bg-forest"
                    } ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openQuote()}
              className={`hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 cursor-pointer ${
                isTransparent
                  ? "bg-mango text-forest-deep hover:bg-white shadow-lg shadow-black/20"
                  : "bg-forest text-cream hover:bg-forest-deep shadow-md shadow-forest/15"
              }`}
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={`lg:hidden flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                isTransparent
                  ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                  : "border-forest/15 bg-white text-forest hover:bg-forest/5"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={handleMegaEnter}
            onMouseLeave={handleMegaLeave}
            className="hidden lg:block absolute top-full left-0 right-0 bg-cream border-b border-forest/15 shadow-2xl text-charcoal"
          >
            <div className="mx-auto max-w-[1400px] px-10 py-8">
              <div className="grid grid-cols-12 gap-8">
                {/* Industrial & Export Column */}
                <div className="col-span-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-leaf mb-4">
                    Industrial, Aseptic & IQF
                  </p>
                  <ul className="space-y-2">
                    {industrialCategories.map((cat) => (
                      <li key={cat.id}>
                        <Link
                          href={`/products?category=${cat.id}`}
                          onClick={() => setMegaOpen(false)}
                          className="group flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-white transition-colors"
                        >
                          <div>
                            <div className="text-sm font-semibold text-forest group-hover:text-leaf transition-colors">
                              {cat.name}
                            </div>
                            <div className="text-xs text-charcoal/65 line-clamp-1">
                              {cat.tagline}
                            </div>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-forest/40 group-hover:text-forest transition-colors shrink-0" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mansa FMCG Column */}
                <div className="col-span-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange mb-4">
                    Mansa Consumer & HORECA
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {fmcgCategories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/products?category=${cat.id}`}
                        onClick={() => setMegaOpen(false)}
                        className="group flex items-center justify-between rounded-xl px-3 py-2 hover:bg-white transition-colors"
                      >
                        <span className="text-sm font-medium text-charcoal group-hover:text-forest transition-colors">
                          {cat.name}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-charcoal/35 group-hover:text-forest transition-colors" />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Featured Highlight & Catalogues */}
                <div className="col-span-4">
                  <div className="rounded-2xl bg-forest text-cream p-5 h-full flex flex-col justify-between relative overflow-hidden">
                    <div className="relative z-10">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-mango mb-2">
                        <Sparkles className="h-3.5 w-3.5" />
                        Flagship Export Highlight
                      </span>
                      <h4 className="font-serif text-xl font-bold mb-1.5">
                        Alphonso & Totapuri Mango Pulps
                      </h4>
                      <p className="text-xs text-cream/80 leading-relaxed mb-4">
                        Available year-round in 215 kg aseptic MS drums, 3.1 kg OTS cans, and 28° Brix concentrates.
                      </p>
                      <Link
                        href="/products/alphonso-mango-pulp"
                        onClick={() => setMegaOpen(false)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-mango hover:underline"
                      >
                        View Alphonso Specifications
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="relative z-10 mt-5 pt-4 border-t border-white/15 flex flex-wrap gap-3">
                      <a
                        href={COMPANY_INFO.catalogues.international}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-medium text-cream hover:bg-white/20 transition-colors"
                      >
                        <FileDown className="h-3.5 w-3.5 text-mango" />
                        International Catalogue
                      </a>
                      <a
                        href={COMPANY_INFO.catalogues.mansa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-medium text-cream hover:bg-white/20 transition-colors"
                      >
                        <FileDown className="h-3.5 w-3.5 text-mango" />
                        Mansa FMCG Catalogue
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-forest-deep/70 backdrop-blur-sm lg:hidden"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="ml-auto flex h-full w-full max-w-sm flex-col bg-cream text-charcoal shadow-2xl overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-forest/10 px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/images/jadli/site/logo.png"
                    alt="Jadli Foods"
                    className="h-8 w-auto"
                  />
                  <span className="font-serif text-base font-bold text-forest">
                    Jadli Foods
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-forest/5 text-forest"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 px-6 py-6 space-y-1">
                {NAV_LINKS.map((item) => {
                  if (item.hasMega) {
                    return (
                      <div key={item.href} className="border-b border-forest/10 py-2">
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="font-serif text-lg font-semibold text-forest py-1"
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() => setMobileProductsOpen((v) => !v)}
                            aria-label="Toggle product categories"
                            className="p-2 text-forest"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${
                                mobileProductsOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        </div>
                        <AnimatePresence>
                          {mobileProductsOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden pl-3 pt-1 pb-2 space-y-1.5"
                            >
                              {PRODUCT_CATEGORIES.map((cat) => (
                                <Link
                                  key={cat.id}
                                  href={`/products?category=${cat.id}`}
                                  onClick={() => setMobileOpen(false)}
                                  className="block py-1 text-sm text-charcoal/80 hover:text-forest"
                                >
                                  {cat.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block border-b border-forest/10 py-3 font-serif text-lg font-semibold text-forest hover:text-leaf transition-colors"
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  href="/gallery"
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-forest/10 py-3 font-serif text-lg font-semibold text-forest hover:text-leaf transition-colors"
                >
                  Gallery
                </Link>
              </div>

              <div className="bg-cream-soft p-6 space-y-4 border-t border-forest/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openQuote();
                  }}
                  className="w-full rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream shadow-md"
                >
                  Get a Quote
                </button>
                <div className="space-y-2 text-xs text-charcoal/80">
                  <a
                    href={COMPANY_INFO.phones.headOfficeTelHref}
                    className="flex items-center gap-2 hover:text-forest"
                  >
                    <Phone className="h-3.5 w-3.5 text-leaf" />
                    {COMPANY_INFO.phones.headOffice}
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.emails.primary}`}
                    className="flex items-center gap-2 hover:text-forest"
                  >
                    <Mail className="h-3.5 w-3.5 text-leaf" />
                    {COMPANY_INFO.emails.primary}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
