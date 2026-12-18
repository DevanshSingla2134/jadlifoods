export interface GalleryItem {
  id: string;
  title: string;
  category: "Manufacturing" | "Products" | "Exhibitions & Awards" | "Orchards & CSR";
  image: string;
  caption: string;
  aspect?: "tall" | "wide" | "square";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-hero",
    title: "Alphonso Mango & Tropical Harvest",
    category: "Products",
    image: "/images/editorial/hero-tropical.jpg",
    caption: "Sun-ripened Alphonso mangoes and golden single-strength puree",
    aspect: "wide",
  },
  {
    id: "g-mfg",
    title: "Aseptic Evaporation & Processing Line",
    category: "Manufacturing",
    image: "/images/editorial/manufacturing-hero.jpg",
    caption: "Stainless-steel double-effect evaporators and quality control specialists",
    aspect: "wide",
  },
  {
    id: "g-award-2026",
    title: "Innovation in Food Award — AAHAR 2026",
    category: "Exhibitions & Awards",
    image: "/images/jadli/news/innovation-award-2026.jpg",
    caption: "Jadli Foods honored at AAHAR 2026, Bharat Mandapam, New Delhi",
    aspect: "square",
  },
  {
    id: "g-f1",
    title: "Plant Operations & Extraction Line",
    category: "Manufacturing",
    image: "/images/jadli/factory/factory-1.jpg",
    caption: "Hygienic fruit washing, sorting, and extraction infrastructure",
    aspect: "square",
  },
  {
    id: "g-pulps",
    title: "Tropical Pulps & Tamarind Concentrate",
    category: "Products",
    image: "/images/editorial/pulps-collection.jpg",
    caption: "Alphonso mango pulp, white guava puree, and 65° Brix tamarind concentrate",
    aspect: "tall",
  },
  {
    id: "g-krishi",
    title: "Krishi Vikram 2025 Best Enterprise Award",
    category: "Exhibitions & Awards",
    image: "/images/jadli/news/krishi-vikram-2025.jpg",
    caption: "Award ceremony in New Delhi recognizing 3,000+ farmer partnerships",
    aspect: "wide",
  },
  {
    id: "g-f2",
    title: "Aseptic Filling & Processing Facility",
    category: "Manufacturing",
    image: "/images/jadli/factory/factory-2.jpg",
    caption: "Multi-locational HACCP accredited sterile processing lines",
    aspect: "square",
  },
  {
    id: "g-iqf",
    title: "IQF Mango & Red Papaya Dices",
    category: "Products",
    image: "/images/editorial/iqf-dices.jpg",
    caption: "Free-flowing 6×6mm, 10×10mm & 15×15mm Individually Quick Frozen dices",
    aspect: "square",
  },
  {
    id: "g-gulfood",
    title: "Gulfood Dubai International Showcase",
    category: "Exhibitions & Awards",
    image: "/images/jadli/news/gulfood-2024.jpg",
    caption: "Meeting global buyers across the Middle East, Europe & Africa",
    aspect: "wide",
  },
  {
    id: "g-orchard",
    title: "Orchard-to-Plant Sourcing",
    category: "Orchards & CSR",
    image: "/images/editorial/orchard-harvest.jpg",
    caption: "Partner orchards across Ratnagiri, Krishnagiri, Chittoor & Gujarat",
    aspect: "tall",
  },
  {
    id: "g-mansa",
    title: "Mansa FMCG Culinary Range",
    category: "Products",
    image: "/images/editorial/mansa-fmcg-showcase.jpg",
    caption: "Fruit jams, traditional pickles, ketchups, sauces, and squashes",
    aspect: "wide",
  },
  {
    id: "g-f3",
    title: "Industrial Processing Equipment",
    category: "Manufacturing",
    image: "/images/jadli/factory/factory-5.jpg",
    caption: "20 MT/hr mango pulping capacity and automated inspection",
    aspect: "square",
  },
  {
    id: "g-logistics",
    title: "215 kg Aseptic Drum Export Dispatch",
    category: "Manufacturing",
    image: "/images/editorial/export-logistics.jpg",
    caption: "Palletized aseptic steel drums staged for 20' FCL container loading",
    aspect: "wide",
  },
  {
    id: "g-aahar1",
    title: "AAHAR International Food Fair",
    category: "Exhibitions & Awards",
    image: "/images/jadli/gallery/aahar-1.jpg",
    caption: "Showcasing Mansa & Industrial Purees in New Delhi",
    aspect: "square",
  },
  {
    id: "g-csr",
    title: "Community & CSR Initiative",
    category: "Orchards & CSR",
    image: "/images/jadli/gallery/csr.jpg",
    caption: "Jadli Foods community outreach & Blind School CSR support",
    aspect: "square",
  },
  {
    id: "g-f7",
    title: "Quality Control & Sterile Operations",
    category: "Manufacturing",
    image: "/images/jadli/factory/factory-7.jpg",
    caption: "Continuous quality monitoring across Roorkee and Krishnagiri plants",
    aspect: "square",
  },
];
