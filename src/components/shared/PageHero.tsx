"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  description: string;
  breadcrumb: { label: string; href?: string }[];
  image?: string;
}

export function PageHero({
  eyebrow,
  title,
  italicWord,
  description,
  breadcrumb,
  image = "/images/editorial/hero-tropical.jpg",
}: PageHeroProps) {
  const shouldReduce = useReducedMotion();

  return (
    <section className="relative bg-forest text-white pt-32 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest/95 to-forest/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-cream/70 mb-6">
          <Link href="/" className="hover:text-mango transition-colors">
            Home
          </Link>
          {breadcrumb.map((item) => (
            <React.Fragment key={item.label}>
              <ChevronRight className="h-3.5 w-3.5 text-cream/40" />
              {item.href ? (
                <Link href={item.href} className="hover:text-mango transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-mango font-semibold">{item.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <motion.div
          initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-mango mb-3">
            {eyebrow}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] text-white mb-5">
            {title}{" "}
            {italicWord && (
              <span className="italic font-normal text-mango">{italicWord}</span>
            )}
          </h1>
          <p className="text-base sm:text-lg text-cream/85 leading-relaxed max-w-2xl">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
