export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: "Award" | "Exhibition" | "Product Launch" | "Harvest Update";
  location?: string;
  summary: string;
  details: string[];
  image: string;
  highlight?: boolean;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "aahar-2026-innovation-award",
    title: "Jadli Foods Honored with Innovation in Food Award at AAHAR 2026",
    date: "March 2026",
    category: "Award",
    location: "Bharat Mandapam, Pragati Maidan, New Delhi",
    summary:
      "Recognized at AAHAR 2026 for pioneering innovation across every stage of food processing—bridging farmer capabilities with global quality standards.",
    details: [
      "Jadli Foods (India) Pvt. Ltd. received the Innovation in Food Award at AAHAR 2026, one of India's premier food and hospitality exhibitions.",
      "The award reflects continuous investment in farm-to-facility excellence, pairing traditional Indian agricultural strength with modern aseptic, IQF, and FMCG processing techniques.",
      "Jadli Foods also showcased 'Man Chaha Swaad' with Mansa at Hall 4G, Stand 01B (10–14 March 2026), presenting fruit pulps, tomato paste, jams, pickles, and sauces.",
    ],
    image: "/images/jadli/news/innovation-award-2026.jpg",
    highlight: true,
  },
  {
    id: "anuga-2025-cologne",
    title: "Jadli Foods Exhibits at Anuga 2025 — Cologne, Germany",
    date: "October 4–8, 2025",
    category: "Exhibition",
    location: "Koelnmesse, Cologne, Germany (Hall 07.1 | Stand F021)",
    summary:
      "Connecting with global beverage, dairy, and food leaders in Cologne to showcase aseptic fruit purees, concentrates, and IQF solutions.",
    details: [
      "Participated at Anuga 2025, the world's leading trade fair for food & beverages, at Hall 07.1, Stand F021.",
      "Presented Jadli Foods' full portfolio of aseptic tropical fruit purees, double-effect evaporated concentrates, and IQF mango & papaya dices to European and global buyers.",
    ],
    image: "/images/jadli/news/anuga-2025.png",
  },
  {
    id: "krishi-vikram-2025-award",
    title: "Best Food Processing Enterprise Award at Krishi Vikram 2025",
    date: "July 9, 2025",
    category: "Award",
    location: "Le Meridien, New Delhi",
    summary:
      "Honored as Best Food Processing Enterprise in the presence of Hon'ble Union Minister of Commerce & Industry Shri Piyush Goyal, celebrating 3,000+ partner farmers.",
    details: [
      "Jadli Foods (India) Pvt. Ltd. was awarded Best Food Processing Enterprise at Krishi Vikram 2025 in New Delhi.",
      "The company dedicated the milestone to its network of over 3,000+ partner farmers whose orchards and harvest precision form the backbone of every finished batch.",
      "The ceremony featured Hon'ble Union Minister of Commerce & Industry Shri Piyush Goyal, highlighting India's growing global stature in food processing.",
    ],
    image: "/images/jadli/news/krishi-vikram-2025.jpg",
    highlight: true,
  },
  {
    id: "iqf-totapuri-mango-dices-launch",
    title: "Introducing IQF Totapuri Mango Dices — Fresh, Frozen & Flavorful",
    date: "2025",
    category: "Product Launch",
    summary:
      "New free-flowing Individually Quick Frozen Totapuri mango dices launched for international desserts, ice creams, smoothies, and HORECA kitchens.",
    details: [
      "Made from selected ripe Totapuri mangoes and individually quick frozen to lock in natural color, taste, and nutrition with zero clumping.",
      "Processed in FSSC 22000 and ISO-certified facilities in uniform dice sizes (6×6mm, 10×10mm, 15×15mm) for effortless bulk portioning.",
    ],
    image: "/images/editorial/iqf-dices.jpg",
  },
  {
    id: "totapuri-harvest-2025",
    title: "2025 Harvest Totapuri Mango Pulp & 28° Brix Concentrate Ready for Global Shipment",
    date: "2025",
    category: "Harvest Update",
    summary:
      "Fresh seasonal batches of sun-ripened Totapuri Mango Puree (Min 16° Brix) and Concentrate (Min 28° Brix) now shipping globally.",
    details: [
      "Produced in FSSC 22000, ISO, and FSSAI-certified manufacturing units with bright golden-yellow color, smooth flowing consistency, and zero artificial additives.",
      "Available in aseptic drums and foodservice cans for beverage, ice cream, dairy, and baby food manufacturers worldwide.",
    ],
    image: "/images/editorial/pulps-collection.jpg",
  },
  {
    id: "indusfood-2025",
    title: "Showcasing Aseptic, Canned & Frozen Innovations at IndusFood 2025",
    date: "January 8–10, 2025",
    category: "Exhibition",
    location: "India Exposition Mart, Greater Noida (Hall #5, Stall #O04-A)",
    summary:
      "Presented Alphonso, Kesar & Totapuri mango pulps, pink & white guava purees, tomato paste, and frozen IQF ranges to international importers.",
    details: [
      "Demonstrated Jadli Foods' integrated supply capabilities across aseptic drum packing, OTS cans, and IQF frozen fruit cubes.",
    ],
    image: "/images/jadli/news/indusfood-2025.jpg",
  },
  {
    id: "gulfood-aahar-2024",
    title: "Strong Global Response at Gulfood 2024 Dubai & AAHAR 2024 New Delhi",
    date: "February – March 2024",
    category: "Exhibition",
    location: "Dubai World Trade Centre & Pragati Maidan, New Delhi",
    summary:
      "Strengthened partnerships across 55+ export countries and 250+ industrial clients at the Middle East and India's flagship food trade fairs.",
    details: [
      "Exhibited at Gulfood 2024 Dubai (19–23 February 2024) and AAHAR 2024 New Delhi (7–11 March 2024, Hall 12A, 4G).",
      "Highlighted both industrial fruit pulps/concentrates and Mansa consumer/HORECA pickles, jams, sauces, and pastes.",
    ],
    image: "/images/jadli/news/gulfood-2024.jpg",
  },
  {
    id: "mofpi-outstanding-export-award",
    title: "Outstanding Export Performance Award by Ministry of Food Processing Industries (MoFPI)",
    date: "Vigyan Bhawan, New Delhi",
    category: "Award",
    location: "Vigyan Bhawan, New Delhi",
    summary:
      "Honored by Hon'ble Secretary Smt. Pushpa Subramanyam (MoFPI, Govt. of India) at the All India Food Processors' Association Platinum Jubilee Conference.",
    details: [
      "Recognized for over 20 years of consistent international export excellence and enduring partnerships with global food and beverage brands.",
    ],
    image: "/images/jadli/news/sial-paris.jpg",
  },
];
