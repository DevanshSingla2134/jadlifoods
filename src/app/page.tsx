import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutIntroSection } from "@/components/home/AboutIntroSection";
import { ProductShowcaseSection } from "@/components/home/ProductShowcaseSection";
import { MansaFmcgSection } from "@/components/home/MansaFmcgSection";
import { ManufacturingSection } from "@/components/home/ManufacturingSection";
import { CertificationsSection } from "@/components/home/CertificationsSection";
import { GlobalExportsSection } from "@/components/home/GlobalExportsSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { NewsUpdatesSection } from "@/components/home/NewsUpdatesSection";
import { GalleryPreviewSection } from "@/components/home/GalleryPreviewSection";
import { ContactEnquirySection } from "@/components/home/ContactEnquirySection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutIntroSection />
      <ProductShowcaseSection />
      <MansaFmcgSection />
      <ManufacturingSection />
      <CertificationsSection />
      <GlobalExportsSection />
      <WhyChooseSection />
      <NewsUpdatesSection />
      <GalleryPreviewSection />
      <ContactEnquirySection />
    </>
  );
}
