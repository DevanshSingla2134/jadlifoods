"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { QuoteProvider } from "./QuoteContext";
import { QuoteModal } from "./QuoteModal";
import { CustomCursor } from "@/components/motion/MotionPrimitives";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <QuoteProvider>
        {children}
        <QuoteModal />
        <CustomCursor />
      </QuoteProvider>
    </MotionConfig>
  );
}
