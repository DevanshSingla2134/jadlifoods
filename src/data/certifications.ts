export interface Certification {
  id: string;
  name: string;
  shortName: string;
  issuer: string;
  category: "Food Safety" | "Global Regulatory" | "Religious & Ethical" | "Export & Organic";
  description: string;
  logo: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: "fssc-22000",
    name: "FSSC 22000 Certified",
    shortName: "FSSC 22000",
    issuer: "URS, United Kingdom",
    category: "Food Safety",
    description:
      "GFSI-recognized Food Safety Management System (FSMS) certification covering end-to-end processing, aseptic filling, and storage.",
    logo: "/images/jadli/logo/fssc-22000.png",
  },
  {
    id: "urs-iso-haccp",
    name: "ISO 22000 & Multi-Locational HACCP",
    shortName: "ISO 22000 / HACCP",
    issuer: "URS & TÜV SÜD Germany",
    category: "Food Safety",
    description:
      "Multi-locational Hazard Analysis and Critical Control Points accreditation ensuring stringent hygiene and hazard prevention across North & South India plants.",
    logo: "/images/jadli/logo/urs.png",
  },
  {
    id: "us-fda",
    name: "US FDA Registered Facility",
    shortName: "US FDA",
    issuer: "U.S. Food & Drug Administration",
    category: "Global Regulatory",
    description:
      "Compliant with U.S. Food and Drug Administration food facility registration and safety requirements for international shipments.",
    logo: "/images/jadli/logo/us-fda.png",
  },
  {
    id: "fssai",
    name: "FSSAI Licensed Manufacturer",
    shortName: "FSSAI",
    issuer: "Food Safety & Standards Authority of India",
    category: "Global Regulatory",
    description:
      "Central licensing and continuous regulatory compliance under India's apex food safety and quality standards body.",
    logo: "/images/jadli/logo/fssai.png",
  },
  {
    id: "apeda",
    name: "APEDA Registered Exporter",
    shortName: "APEDA",
    issuer: "Ministry of Commerce & Industry, Govt. of India",
    category: "Export & Organic",
    description:
      "Registered member of the Agricultural and Processed Food Products Export Development Authority, supporting global Indian agro-exports.",
    logo: "/images/jadli/logo/apeda.png",
  },
  {
    id: "halal-india",
    name: "Halal India Certified",
    shortName: "Halal India",
    issuer: "Halal India Pvt. Ltd.",
    category: "Religious & Ethical",
    description:
      "Audited Halal compliance across processing lines, serving Middle East, Far East, and global Halal food & beverage markets.",
    logo: "/images/jadli/logo/halal-india.png",
  },
  {
    id: "kosher-check",
    name: "Kosher Certified (STAR-K / Kosher Check)",
    shortName: "Kosher Certified",
    issuer: "STAR-K USA & Kosher Check",
    category: "Religious & Ethical",
    description:
      "Strict Kosher supervision and certification enabling supply to North American, European, and global Kosher food manufacturers.",
    logo: "/images/jadli/logo/kosher-check.png",
  },
  {
    id: "sedex",
    name: "Sedex Member",
    shortName: "Sedex",
    issuer: "Supplier Ethical Data Exchange",
    category: "Religious & Ethical",
    description:
      "Committed to responsible sourcing, ethical workplace practices, environmental stewardship, and transparent supply chains.",
    logo: "/images/jadli/logo/sedex.png",
  },
  {
    id: "usda-organic",
    name: "USDA Organic",
    shortName: "USDA Organic",
    issuer: "USDA National Organic Program",
    category: "Export & Organic",
    description:
      "Meets stringent organic handling and processing guidelines for certified organic raw material lots.",
    logo: "/images/jadli/logo/usda-organic.png",
  },
  {
    id: "india-organic",
    name: "India Organic (NPOP)",
    shortName: "India Organic",
    issuer: "APEDA National Programme for Organic Production",
    category: "Export & Organic",
    description:
      "Certified under India's National Programme for Organic Production for traceable, pesticide-free fruit processing.",
    logo: "/images/jadli/logo/india-organic.png",
  },
];

export const RECOGNITIONS = [
  {
    title: "Star Status Manufacturer Export House",
    authority: "Government of India",
    detail: "Officially recognized for sustained export performance and international trade credibility.",
  },
  {
    title: "Innovation in Food Award — AAHAR 2026",
    authority: "AAHAR International Food & Hospitality Fair",
    detail: "Honored for advancing food processing innovation from farm-level sourcing to global quality standards.",
  },
  {
    title: "Best Food Processing Enterprise — Krishi Vikram 2025",
    authority: "Krishi Vikram (New Delhi, July 2025)",
    detail: "Awarded in the presence of Hon'ble Union Minister of Commerce & Industry Shri Piyush Goyal.",
  },
  {
    title: "Outstanding Export Performance Award",
    authority: "Ministry of Food Processing Industries (MoFPI), Govt. of India",
    detail: "Presented at the All India Food Processors' Association Platinum Jubilee Conference at Vigyan Bhawan.",
  },
];

export const INDUSTRY_ASSOCIATIONS = ["APEDA", "CII", "FICCI", "PHD Chamber", "AEPC"];
