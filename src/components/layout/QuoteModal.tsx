"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShieldCheck, Globe2 } from "lucide-react";
import { useQuoteModal } from "./QuoteContext";
import { EnquiryForm } from "@/components/shared/EnquiryForm";

export function QuoteModal() {
  const { isOpen, preselectedProduct, closeQuote } = useQuoteModal();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuote();
    };
    if (isOpen) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeQuote]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuote}
            className="fixed inset-0 bg-forest-deep/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-cream p-6 sm:p-8 shadow-2xl border border-forest/15"
          >
            <button
              type="button"
              onClick={closeQuote}
              aria-label="Close quote modal"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-forest/5 text-forest hover:bg-forest hover:text-cream transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-6 pr-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-mango/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-forest mb-3">
                <Globe2 className="h-3.5 w-3.5 text-orange" />
                Direct Export & Domestic Desk
              </div>
              <h2
                id="quote-modal-title"
                className="font-serif text-2xl sm:text-3xl font-bold text-forest"
              >
                Request a Commercial Quote
              </h2>
              <p className="text-sm text-charcoal/75 mt-1.5">
                Share your target specification, container load, or sample request. Served directly by our New Delhi export and commercial team.
              </p>
            </div>

            <EnquiryForm key={preselectedProduct} defaultProduct={preselectedProduct} compact />

            <div className="mt-5 pt-4 border-t border-forest/10 flex flex-wrap items-center justify-between gap-2 text-xs text-charcoal/65">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-leaf" />
                FSSC 22000 & Multi-Locational HACCP Certified
              </span>
              <span>
                Urgent line:{" "}
                <a href="tel:+919667006053" className="font-semibold text-forest hover:underline">
                  +91 9667006053
                </a>
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
