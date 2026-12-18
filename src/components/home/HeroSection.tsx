"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowDown, Award, Globe2, ShieldCheck } from "lucide-react";
import { MagneticButton } from "@/components/motion/MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], shouldReduce ? [0, 0] : [0, 120]);
  const bgScale = useTransform(scrollYProgress, [0, 1], shouldReduce ? [1, 1] : [1.03, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], shouldReduce ? [1, 1] : [1, 0.25]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-forest-deep text-white pt-28 pb-10"
    >
      {/* Parallax Cinematic Backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/images/editorial/hero-tropical.jpg"
          alt="Fresh sun-ripened Alphonso mangoes, guavas, and golden mango puree"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/90 via-forest-deep/65 to-forest-deep/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-transparent to-forest-deep/55" />
      </motion.div>

      {/* Subtle Floating Botanical Accents */}
      {!shouldReduce && (
        <>
          <motion.div
            aria-hidden="true"
            animate={{ y: [-10, 10, -10], rotate: [0, 4, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute top-32 right-[12%] hidden lg:block h-44 w-44 rounded-full bg-mango/15 blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            animate={{ y: [12, -12, 12] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute bottom-32 right-[28%] hidden lg:block h-56 w-56 rounded-full bg-leaf/20 blur-3xl"
          />
        </>
      )}

      {/* Main Editorial Copy */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto my-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10 py-10"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-mango mb-7"
          >
            <span className="h-2 w-2 rounded-full bg-mango" />
            Jadli Foods (India) Pvt. Ltd. • Est. 1999
          </motion.div>

          <motion.h1
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold leading-[1.06] tracking-tight text-white mb-6"
          >
            From Nature&apos;s Finest Harvests to the World&apos;s{" "}
            <span className="italic text-mango font-normal">Finest Foods.</span>
          </motion.h1>

          <motion.p
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: EASE }}
            className="text-base sm:text-lg md:text-xl text-cream/90 leading-relaxed max-w-2xl mb-10 font-light"
          >
            Delivering premium fruit pulps, concentrates, processed foods and FMCG products with uncompromising quality since 1999.
          </motion.p>

          <motion.div
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: EASE }}
            className="flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <Link
                href="/products"
                className="group inline-flex items-center gap-3 rounded-full bg-mango px-7 py-4 text-sm font-bold tracking-wide text-forest-deep shadow-xl shadow-black/25 transition-all hover:bg-white"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-md px-7 py-4 text-sm font-semibold tracking-wide text-white transition-all hover:bg-white hover:text-forest-deep"
              >
                <span>Discover Jadli Foods</span>
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Verified Credentials & Scroll Cue */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10 pt-6 border-t border-white/15">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-xs text-cream/85">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-mango" />
              FSSC 22000 & Multi-Locational HACCP
            </span>
            <span className="inline-flex items-center gap-2">
              <Award className="h-4 w-4 text-mango" />
              Govt. of India Star Export House
            </span>
            <span className="inline-flex items-center gap-2">
              <Globe2 className="h-4 w-4 text-mango" />
              Exporting to 55+ Countries
            </span>
          </div>

          <a
            href="#company-intro"
            className="hidden sm:inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-cream/80 hover:text-mango transition-colors"
          >
            <span>Scroll to Explore</span>
            <motion.span
              animate={shouldReduce ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-mango" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
