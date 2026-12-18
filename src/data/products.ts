export type ProductCategoryId =
  | "fruit-pulp-concentrates"
  | "bakery-ingredients"
  | "processed-foods"
  | "frozen-foods"
  | "iqf-products"
  | "jams"
  | "pickles-chutneys"
  | "ketchup-sauces"
  | "vinegar"
  | "squash-syrups"
  | "canned-foods";

export interface ProductCategory {
  id: ProductCategoryId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  segment: "Industrial & Export" | "Mansa FMCG" | "Both";
}

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  category: ProductCategoryId;
  categoryLabel: string;
  brand: "Jadli Foods" | "Mansa";
  shortDescription: string;
  fullDescription: string;
  image: string;
  featured?: boolean;
  varieties?: string[];
  applications: string[];
  packaging: string[];
  specifications: ProductSpecItem[];
  microbiology?: ProductSpecItem[];
  shelfLifeAndStorage?: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "fruit-pulp-concentrates",
    name: "Fruit Pulp & Concentrates",
    shortName: "Pulps & Concentrates",
    tagline: "Aseptic & canned tropical purees for global beverage, dairy & food leaders",
    description:
      "100% natural, non-GMO fruit pulps, purees, and double-effect evaporated concentrates processed from India's finest mango, guava, banana, litchi, apricot, tamarind, and tomato belts.",
    image: "/images/editorial/pulps-collection.jpg",
    segment: "Industrial & Export",
  },
  {
    id: "bakery-ingredients",
    name: "Bakery Ingredients",
    shortName: "Bakery",
    tagline: "Fruit fillings, tutti frutti & hulled sesame seeds for artisan and industrial bakeries",
    description:
      "Consistent, bake-stable fruit preparations, colorful dried papaya tutti frutti, and Gujarat-origin hulled sesame seeds trusted by European and domestic bakeries.",
    image: "/images/editorial/bakery-jams.jpg",
    segment: "Both",
  },
  {
    id: "processed-foods",
    name: "Processed Foods",
    shortName: "Processed Foods",
    tagline: "Value-added culinary staples crafted under Mansa & private labels",
    description:
      "Authentic Indian pickles, squash cordials, tomato sauces, and hermetically sealed canned fruits & vegetables made under strict HACCP hygiene.",
    image: "/images/editorial/mansa-fmcg-showcase.jpg",
    segment: "Mansa FMCG",
  },
  {
    id: "frozen-foods",
    name: "Frozen Foods",
    shortName: "Frozen Foods",
    tagline: "Naturally preserved frozen pulps & seasonal produce without preservatives",
    description:
      "Rapid-frozen fruit purees and seasonal vegetables locking in original cellular taste, bright color, and nutritional integrity for year-round off-season availability.",
    image: "/images/editorial/iqf-dices.jpg",
    segment: "Industrial & Export",
  },
  {
    id: "iqf-products",
    name: "IQF Products",
    shortName: "IQF",
    tagline: "Individually Quick Frozen Alphonso, Totapuri mango & red papaya dices",
    description:
      "Free-flowing 6×6mm, 10×10mm, and 15×15mm fruit dices with zero chemical preservatives, minimal ice crystal formation, and firm mouthfeel.",
    image: "/images/editorial/iqf-dices.jpg",
    segment: "Industrial & Export",
  },
  {
    id: "jams",
    name: "Jams",
    shortName: "Jams",
    tagline: "Mansa fruit jams in 9 classic orchard & berry flavors",
    description:
      "Rich, spreadable fruit jams crafted from select orchard harvests in glass bottles, HDPE jars, and bulk foodservice tins.",
    image: "/images/editorial/bakery-jams.jpg",
    segment: "Mansa FMCG",
  },
  {
    id: "pickles-chutneys",
    name: "Pickles & Chutneys",
    shortName: "Pickles & Chutneys",
    tagline: "Traditional Indian pickles & sweet-spicy mango chutneys",
    description:
      "Sorted fruits and vegetables blended with authentic Indian spices—preserving traditional culinary heritage with modern food-safe processing.",
    image: "/images/editorial/pickles-chutneys.jpg",
    segment: "Mansa FMCG",
  },
  {
    id: "ketchup-sauces",
    name: "Ketchup & Sauces",
    shortName: "Ketchup & Sauces",
    tagline: "Zestful tomato ketchup & culinary dipping sauces",
    description:
      "Sweet and tangy tomato ketchup alongside Green Chilli, Red Chilli, Soya, and Hot & Sweet sauces tailored for retail and HORECA kitchens.",
    image: "/images/editorial/mansa-fmcg-showcase.jpg",
    segment: "Mansa FMCG",
  },
  {
    id: "vinegar",
    name: "Vinegar",
    shortName: "Vinegar",
    tagline: "Brewed white & black culinary vinegars for kitchens and foodservice",
    description:
      "Clean, consistent White and Black Vinegar packaged in convenient retail and HORECA bottle formats.",
    image: "/images/editorial/mansa-fmcg-showcase.jpg",
    segment: "Mansa FMCG",
  },
  {
    id: "squash-syrups",
    name: "Squash & Syrups",
    shortName: "Squash & Syrups",
    tagline: "Refreshing fruit squashes and classic Rose & Khus syrups",
    description:
      "Vibrant non-alcoholic fruit cordials in Orange, Litchi, and Lemon alongside aromatic Rose and Khus syrups.",
    image: "/images/editorial/squash-syrups.jpg",
    segment: "Mansa FMCG",
  },
  {
    id: "canned-foods",
    name: "Canned Foods",
    shortName: "Canned Foods",
    tagline: "Hermetically sealed pulps, tropical fruit slices, murabbas & Sarson Ka Saag",
    description:
      "High-integrity OTS canned food products preserving nutritional value and rich orchard taste across 3.1 kg and 5.25 kg foodservice formats.",
    image: "/images/editorial/canned-tomato.jpg",
    segment: "Both",
  },
];

export const PRODUCTS: Product[] = [
  // === FRUIT PULP & CONCENTRATES ===
  {
    slug: "alphonso-mango-pulp",
    name: "Alphonso Mango Pulp",
    category: "fruit-pulp-concentrates",
    categoryLabel: "Fruit Pulp & Concentrates",
    brand: "Jadli Foods",
    featured: true,
    shortDescription:
      "Extracted from the King of Mangoes—rich golden saffron hue, intense sweet aroma, Min 16° Brix, with zero additives.",
    fullDescription:
      "We bring the seasonal variety of the King of Mangoes, Alphonso, available throughout the year through our aseptic and canning processing lines. Selected, sound, sun-ripened mangoes are washed, inspected, and processed without additives so the characteristic sweet taste, vibrant golden color, and floral aroma of ripe Alphonso remain intact—completely free from stones, skin shreds, pesticide residue, and specks.",
    image: "/images/editorial/hero-tropical.jpg",
    applications: [
      "Fruit Juices, Nectars & Smoothies",
      "Ice Creams, Gelato & Dairy Yogurts",
      "Bakery Fillings, Mousses & Confectionery",
      "Jams, Baby Food & Culinary Sauces",
    ],
    packaging: [
      "215 kg Pre-sterilized Aseptic Bag in MS Drum (72–80 Drums / 20' FCL)",
      "6 Cans × 3.1 kg per Carton (1,000 Cartons / 20' FCL)",
      "4 Cans × 5.25 kg per Carton (900 Cartons / 20' FCL)",
    ],
    specifications: [
      { label: "T.S.S. (Brix)", value: "Min 16° Brix" },
      { label: "Acidity (% as Citric Acid)", value: "Min 0.5%" },
      { label: "pH", value: "3.5 – 4.0" },
      { label: "Sieve Size", value: "1/32\"" },
      { label: "Additives", value: "Nil (100% Natural)" },
      { label: "Pesticide Residue", value: "Absent" },
      { label: "Appearance & Color", value: "Homogeneous liquid, characteristic ripe Alphonso mango color" },
    ],
    microbiology: [
      { label: "TBC (CFU/g)", value: "< 10 CFU/g" },
      { label: "Yeast", value: "< 10 CFU/g" },
      { label: "Moulds", value: "< 5 CFU/g" },
      { label: "Coliform & Pathogens", value: "Nil" },
    ],
  },
  {
    slug: "totapuri-mango-pulp",
    name: "Totapuri Mango Pulp",
    category: "fruit-pulp-concentrates",
    categoryLabel: "Fruit Pulp & Concentrates",
    brand: "Jadli Foods",
    featured: true,
    shortDescription:
      "Bright golden-yellow Totapuri mango puree (Min 14°–16° Brix) engineered for global juice, nectar, and dairy formulations.",
    fullDescription:
      "Processed at our FSSC 22000 and ISO-certified Krishnagiri unit from sun-ripened Totapuri mangoes, our Totapuri Mango Pulp delivers a bright yellow hue, smooth flowing consistency, and authentic ripe mango flavor. Strictly screened through a 1/32\" sieve and free from stones, skin shreds, and pesticide residue.",
    image: "/images/editorial/pulps-collection.jpg",
    applications: [
      "Mango Drinks, Juices & Fruit Nectars",
      "Flavored Milk, Yogurts & Smoothies",
      "Ice Creams, Desserts & Fruit Bars",
      "Jams, Baby Foods & Beverage Concentrates",
    ],
    packaging: [
      "6 Cans × 3.1 kg per Carton (1,000 Cartons / 20' FCL)",
      "4 Cans × 5.25 kg per Carton (900 Cartons / 20' FCL)",
      "1 × 215 kg Aseptic Bag in MS Drum (72 Drums / 20' FCL)",
    ],
    specifications: [
      { label: "Pulp Content", value: "95%" },
      { label: "T.S.S. (Brix)", value: "Min 14° Brix (2025 harvest lots available at Min 16°)" },
      { label: "Acidity (% as Citric Acid)", value: "0.4% – 0.75%" },
      { label: "pH", value: "< 4.0" },
      { label: "Sieve Size", value: "Min 1/32\"" },
      { label: "Ascorbic Acid", value: "Min 100 ppm" },
      { label: "Additives", value: "Citric Acid (or Natural preservative-free lots)" },
      { label: "Pesticide Residue", value: "Absent" },
    ],
    microbiology: [
      { label: "TBC (CFU/g)", value: "< 10 CFU/g" },
      { label: "Yeast", value: "< 10 CFU/g" },
      { label: "Moulds", value: "< 5 CFU/g" },
      { label: "Coliform & Pathogens", value: "Nil" },
    ],
  },
  {
    slug: "totapuri-mango-concentrate",
    name: "Totapuri Mango Concentrate",
    category: "fruit-pulp-concentrates",
    categoryLabel: "Fruit Pulp & Concentrates",
    brand: "Jadli Foods",
    featured: true,
    shortDescription:
      "Min 28.0° Brix high-density concentrate produced in low-temperature Scraped Surface & Double-Effect Evaporators.",
    fullDescription:
      "Extracted from sound, matured, non-GMO ripe Totapuri mangoes and concentrated using a Single Effect Scraped Surface / Mix Flow Double-Effect Evaporator (8 MT/hr line) at low working temperatures and minimal residence time. Packed aseptically in sterile 228 kg MS drums for optimal international freight efficiency.",
    image: "/images/editorial/export-logistics.jpg",
    applications: [
      "Reconstituted Mango Juices & Nectars",
      "Industrial Beverage & Dairy Blending",
      "Ice Creams, Yogurts & Confectionery",
      "Sauces, Jams & Baby Food Formulations",
    ],
    packaging: [
      "228 kg Pre-sterilized Aseptic Bag with Poly Liner in MS Drum",
      "Container Loadability: 80 Drums / 20' FCL",
    ],
    specifications: [
      { label: "T.S.S. (%)", value: "Min 28.0° Brix" },
      { label: "Acidity (% as Citric Acid)", value: "0.8% Min – 1.10%" },
      { label: "Consistency (Bostwick)", value: "4 – 6 cm / 30 sec" },
      { label: "Color", value: "Golden Yellow" },
      { label: "Appearance", value: "Homogenous & Thick" },
    ],
    microbiology: [
      { label: "Total Plate Count", value: "≤ 10 CFU/g" },
      { label: "Yeast & Mold Count", value: "≤ 10 CFU/g" },
      { label: "E. Coli / Coliform / Salmonella", value: "Nil" },
    ],
  },
  {
    slug: "white-pink-guava-pulp",
    name: "White & Pink Guava Pulp / Puree",
    category: "fruit-pulp-concentrates",
    categoryLabel: "Fruit Pulp & Concentrates",
    brand: "Jadli Foods",
    featured: true,
    shortDescription:
      "1/48\" ultra-fine sieved White & Pink Guava purees with minimal grits and characteristic tropical aroma.",
    fullDescription:
      "Sourced from major guava belts and processed through controlled ripening, centrifuging, destoning, blanching, and homogenization before passing through a fine 1/48\" sieve. Available in both Milky White (Allahabad/White varieties) and vibrant Pink Guava variants with minimal grit and zero pesticide residue.",
    image: "/images/editorial/pulps-collection.jpg",
    varieties: ["White Guava Pulp / Puree", "Pink Guava Pulp / Puree"],
    applications: [
      "Guava Juices & Tropical Fruit Blends",
      "Guava Jams, Fruit Bars & Fruit Cheese",
      "Ice Creams, Bakery Cookies & Confectionery",
    ],
    packaging: [
      "6 Cans × 3.1 kg per Carton (1,000 Cartons / 20' FCL)",
      "4 Cans × 5.25 kg per Carton (900 Cartons / 20' FCL)",
      "1 × 215 kg Aseptic Bag in MS Drum (72 Drums / 20' FCL)",
    ],
    specifications: [
      { label: "T.S.S. (Brix)", value: "Min 9° Brix" },
      { label: "Acidity (% as Citric Acid)", value: "0.45% – 0.55%" },
      { label: "pH", value: "< 4.0" },
      { label: "Pulping Sieve", value: "Min 1/48\" sieve (Less Grits)" },
      { label: "Ascorbic Acid", value: "Min 200 ppm" },
      { label: "Color", value: "Milky White / Natural Pink" },
      { label: "Pesticide Residue", value: "Absent" },
    ],
    microbiology: [
      { label: "TBC (CFU/g)", value: "< 10 CFU/g" },
      { label: "Yeast", value: "< 10 CFU/g" },
      { label: "Moulds", value: "< 5 CFU/g" },
      { label: "Coliform & Pathogens", value: "Nil" },
    ],
  },
  {
    slug: "guava-concentrate",
    name: "Guava Concentrate (White & Pink)",
    category: "fruit-pulp-concentrates",
    categoryLabel: "Fruit Pulp & Concentrates",
    brand: "Jadli Foods",
    shortDescription:
      "18.0°–20.0° Brix natural Guava Concentrate evaporated at low temperature—18-month shelf life, zero chemical preservatives.",
    fullDescription:
      "Extracted from sound, matured, non-GMO ripe guavas and concentrated using a Mix Flow Double-Effect Evaporator at low temperatures to preserve authentic guava flavor, creamish-white or pink color, and aroma. Conforms strictly to Good Manufacturing Practices.",
    image: "/images/editorial/pulps-collection.jpg",
    varieties: ["White Guava Concentrate", "Pink Guava Concentrate"],
    applications: [
      "Concentrated Fruit Juice Manufacturing",
      "Dairy Drinks, Smoothies & Nectars",
      "Industrial Jam, Jelly & Dessert Bases",
    ],
    packaging: [
      "225 kg in Aseptic Bag inside MS Drum (80 Drums / 20' FCL)",
    ],
    specifications: [
      { label: "Brix (at 20°C)", value: "18.0° – 20.0° Brix" },
      { label: "Acidity (% as Citric Acid)", value: "0.82% – 1.0%" },
      { label: "pH", value: "3.9 – 4.2" },
      { label: "Sieve Size", value: "Passes through 1/48\" sieve" },
      { label: "Additives & Pesticides", value: "Nil / Absent" },
      { label: "Appearance", value: "Homogenous & Thick, Creamish White" },
    ],
    microbiology: [
      { label: "TPC / Yeast / Mould Count", value: "< 10 CFU/g" },
      { label: "Coliforms / E. Coli / Pathogens", value: "Nil" },
    ],
    shelfLifeAndStorage: "18 months from date of manufacturing; store at 1°–16°C in a cool, dry place away from sunlight, heat, and moisture.",
  },
  {
    slug: "banana-puree",
    name: "Banana Puree (Natural & Acidified)",
    category: "fruit-pulp-concentrates",
    categoryLabel: "Fruit Pulp & Concentrates",
    brand: "Jadli Foods",
    featured: true,
    shortDescription:
      "Cavendish Banana Puree (20–22° Brix) in both Natural and Acidified grades for baby food, bakery, and beverage lines.",
    fullDescription:
      "Extracted from selected varieties of Cavendish bananas ripened in controlled chambers, manually peeled, crushed, deseeded, de-aerated, and sieved through a 1/32\" mesh. Offered in Natural (pH 4.5–5.0) and Acidified (pH 4.0–4.5) specifications with zero artificial colors or flavors.",
    image: "/images/editorial/pulps-collection.jpg",
    varieties: ["Natural Banana Puree", "Acidified Banana Puree"],
    applications: [
      "Baby Food & Infant Cereals",
      "Bakery: Fruit Breads, Cakes, Muffins, Pie Fillings & Icings",
      "Beverages: Milkshakes, Fruit Drinks & Nectars",
      "Dairy: Ice Cream & Fruit Yogurts",
    ],
    packaging: [
      "215 kg Pre-sterilized Aseptic Bag with Poly Liner in MS Drum (80 Drums / 20' FCL)",
      "Hermetically Sealed Sterilized Cans (on request)",
    ],
    specifications: [
      { label: "T.S.S. (%)", value: "20° – 22° Brix" },
      { label: "Acidity (Natural / Acidified)", value: "0.35–0.45% / 0.7% Max" },
      { label: "pH (Natural / Acidified)", value: "4.5–5.0 / 4.0–4.5" },
      { label: "Consistency (Bostwick)", value: "6 – 10 cm / 30 sec" },
      { label: "Pulping Sieve", value: "Min 1/32\" sieve" },
      { label: "Color & Appearance", value: "Creamy White, Homogenous, Thick" },
    ],
    microbiology: [
      { label: "Total Plate Count", value: "≤ 10 CFU/g" },
      { label: "Yeast & Mold Count", value: "≤ 10 CFU/g" },
      { label: "E. Coli / Coliform / Salmonella", value: "Absent" },
    ],
  },
  {
    slug: "tamarind-concentrate",
    name: "Tamarind Concentrate",
    category: "fruit-pulp-concentrates",
    categoryLabel: "Fruit Pulp & Concentrates",
    brand: "Jadli Foods",
    featured: true,
    shortDescription:
      "65° Brix pure Tamarindus Indica Linn extract—rich chocolate-brown viscous concentrate with zero preservatives or sweeteners.",
    fullDescription:
      "100% natural extract of Indian tamarind (Tamarindus Indica Linn) processed under strict quality controls with zero added preservatives or sweeteners. Its deep chocolate-brown color and tangy fruity aroma make it an indispensable natural acidifier and culinary base worldwide.",
    image: "/images/editorial/pulps-collection.jpg",
    applications: [
      "Sauces, Worcestershire & Culinary Condiments",
      "Fruit Juice Blends & Health Drinks",
      "Pickling Agent, Natural Acidifier & Preservative",
      "Confectionery, Syrups & Seasonings",
    ],
    packaging: [
      "55 kg PP Liner Bag in Food-Grade HDPE Drum (378 Drums / 20' FCL)",
    ],
    specifications: [
      { label: "Botanical Name", value: "Tamarindus Indica Linn (Indian)" },
      { label: "T.S.S.", value: "65° Brix" },
      { label: "Acidity (% as Citric Acid)", value: "11.0 ± 2.0%" },
      { label: "pH", value: "2.3 ± 0.4" },
      { label: "Preservative / Sweetener", value: "None (100% Natural Extract)" },
      { label: "Color & Appearance", value: "Chocolate Brown / Reddish Brown Viscous Liquid" },
    ],
    microbiology: [
      { label: "Total Plate Count", value: "Max 10 / gm" },
      { label: "Yeast & Mould", value: "Max 10 / gm" },
      { label: "E. Coli", value: "Nil" },
    ],
  },
  {
    slug: "tomato-paste",
    name: "Tomato Paste (Aseptic)",
    category: "fruit-pulp-concentrates",
    categoryLabel: "Fruit Pulp & Concentrates",
    brand: "Jadli Foods",
    shortDescription:
      "Min 28.0° Brix natural tomato paste concentrated at low temperature—velvety texture, rich red color, zero additives.",
    fullDescription:
      "Made from carefully sorted, non-GMO ripe tomatoes washed and concentrated using a Mix Flow Double-Effect Evaporator at low temperatures to preserve intense tomato sweetness, vibrant natural red hue, and velvety body—completely free from chemical preservatives or additives.",
    image: "/images/editorial/canned-tomato.jpg",
    applications: [
      "Ketchup, Pizza & Pasta Sauces",
      "Culinary Gravies, Soups & Ready-to-Eat Meals",
      "Industrial Condiments & HORECA Kitchens",
    ],
    packaging: [
      "228 kg Aseptic Bag inside MS Drum (80 Drums / 20' FCL)",
    ],
    specifications: [
      { label: "T.S.S.", value: "Min 28.0° Brix" },
      { label: "Acidity (% as Citric Acid)", value: "1.8% – 2.2%" },
      { label: "pH", value: "3.5 – 4.4" },
      { label: "Sieve Size", value: "Passes through 1/48\" sieve" },
      { label: "Additives & Pesticides", value: "Nil / Absent" },
      { label: "Color & Appearance", value: "Natural Red, Homogenous & Thick" },
    ],
    microbiology: [
      { label: "TPC / Yeast / Mould", value: "< 10 CFU/g" },
      { label: "E. Coli / Coliform / Pathogen", value: "Nil" },
    ],
  },
  {
    slug: "litchi-pulp",
    name: "Litchi Pulp",
    category: "fruit-pulp-concentrates",
    categoryLabel: "Fruit Pulp & Concentrates",
    brand: "Jadli Foods",
    shortDescription:
      "Delicate, translucent-white summer litchi pulp (Min 15° Brix) extracted from hand-selected Litchi chinensis harvests.",
    fullDescription:
      "Harvested at peak summer ripeness and monitored by our field agronomists, peeled litchi fruits are extracted through 1/32\" sieve tubes with zero additives—capturing the signature floral sweetness and vitamin-rich profile of Indian litchi.",
    image: "/images/editorial/squash-syrups.jpg",
    applications: [
      "Litchi Juices, Squashes & Mocktail Syrups",
      "Ice Creams, Sorbets & Fruit Bars",
      "Puddings, Pies & Gourmet Desserts",
    ],
    packaging: [
      "6 Cans × 3.1 kg per Carton (1,000 Cartons / 20' FCL)",
      "4 Cans × 5.2 kg per Carton (900 Cartons / 20' FCL)",
      "1 × 215 kg Aseptic Bag in MS Drum (72 Drums / 20' FCL)",
    ],
    specifications: [
      { label: "T.S.S.", value: "Min 15° Brix" },
      { label: "Acidity (% as Citric Acid)", value: "Min 0.5%" },
      { label: "pH", value: "3.5 – 4.0" },
      { label: "Sieve Size", value: "1/32\"" },
      { label: "Additives & Pesticides", value: "Nil / Absent" },
      { label: "Color", value: "Dull White" },
    ],
    microbiology: [
      { label: "TBC (CFU/g)", value: "< 50 CFU/g" },
      { label: "Yeast", value: "< 50 CFU/g" },
      { label: "Moulds", value: "< 10 CFU/g" },
    ],
  },
  {
    slug: "apricot-pulp",
    name: "Apricot Pulp",
    category: "fruit-pulp-concentrates",
    categoryLabel: "Fruit Pulp & Concentrates",
    brand: "Jadli Foods",
    shortDescription:
      "Golden-yellow Himalayan & orchard apricot puree (Min 16° Brix), seedless, additive-free, and richly aromatic.",
    fullDescription:
      "Extracted from completely matured Prunus armeniaca L. apricots, cleaned, de-seeded, sliced, and refined through 1/32\" sieve tubes under computer-monitored hygiene. Completely free from seeds, peels, pips, or off-flavor notes.",
    image: "/images/editorial/pulps-collection.jpg",
    applications: [
      "Apricot Nectars & Fruit Juices",
      "Artisanal Jams, Glazes & Dessert Pies",
      "Ice Creams & Fruit Yogurts",
    ],
    packaging: [
      "6 Cans × 3.1 kg per Carton (1,000 Cartons / 20' FCL)",
      "4 Cans × 5.2 kg per Carton (900 Cartons / 20' FCL)",
      "1 × 215 kg Aseptic Bag in MS Drum (72 Drums / 20' FCL)",
    ],
    specifications: [
      { label: "T.S.S.", value: "Min 16° Brix" },
      { label: "Acidity (% as Citric Acid)", value: "Min 0.5%" },
      { label: "pH", value: "3.5 – 4.0" },
      { label: "Sieve Size", value: "1/32\"" },
      { label: "Additives & Pesticides", value: "Nil / Absent" },
      { label: "Color", value: "Natural Golden Yellow" },
    ],
  },
  {
    slug: "specialty-mango-fruit-pulps",
    name: "Kesar, Neelam, Sindhura & Pineapple Pulps",
    category: "fruit-pulp-concentrates",
    categoryLabel: "Fruit Pulp & Concentrates",
    brand: "Jadli Foods",
    shortDescription:
      "Regional Indian specialty pulps & concentrates—Kesar Mango, Neelam Concentrate, Sindhura Puree, Papaya & Pineapple Pulp.",
    fullDescription:
      "Alongside Alphonso and Totapuri, Jadli Foods processes an extensive portfolio of regional tropical varieties from Gujarat, South India, and Assam—including Kesar Mango Pulp, Neelam Mango Concentrate, Sindhura Mango Puree, Raspuri Mango Pulp, Papaya Puree & Concentrate, and Pineapple Pulp.",
    image: "/images/editorial/orchard-harvest.jpg",
    varieties: [
      "Kesar Mango Pulp",
      "Neelam Mango Concentrate",
      "Sindhura Mango Puree",
      "Raspuri Mango Pulp",
      "Papaya Puree & Concentrate",
      "Pineapple Pulp & Juice Concentrate",
    ],
    applications: [
      "Multi-Fruit Tropical Beverage Blends",
      "Ice Cream & Dairy Flavor Systems",
      "Private-Label Retail & Industrial Supply",
    ],
    packaging: [
      "Pre-sterilized Aseptic Bags in MS Drums",
      "Hermetically Sealed 3.1 kg & 5.25 kg Cans",
    ],
    specifications: [
      { label: "Origin Belts", value: "South Gujarat, Krishnagiri, Chittoor, Mysore & Assam" },
      { label: "Processing", value: "Aseptic, Canned & Frozen Lines" },
      { label: "Quality Assurance", value: "FSSC 22000 & Multi-Locational HACCP" },
    ],
  },

  // === BAKERY INGREDIENTS ===
  {
    slug: "bakery-ingredients-portfolio",
    name: "Bakery Fruit Jams, Tutti Frutti & Hulled Sesame Seeds",
    category: "bakery-ingredients",
    categoryLabel: "Bakery Ingredients",
    brand: "Jadli Foods",
    featured: true,
    shortDescription:
      "Specialized bakery fruit jams, vibrant dried papaya Tutti Frutti, and Gujarat-origin Hulled Sesame Seeds.",
    fullDescription:
      "Our Bakery Ingredients division serves industrial bakeries, patisseries, and European commodity buyers with smooth, spreadable fruit jam preparations, high-grade colorful Tutti Frutti (dried papaya cubes), and hygienically processed Hulled Sesame Seeds sourced from Gujarat's premier growing belts.",
    image: "/images/editorial/bakery-jams.jpg",
    varieties: [
      "Bakery Fruit Jams & Fillings",
      "Tutti Frutti (Dried Papaya)",
      "Hulled Sesame Seeds (Gujarat Origin)",
    ],
    applications: [
      "Fruit Breads, Buns, Cakes & Muffins",
      "Pastries, Tarts, Cookies & Sweet Buns",
      "Artisanal & Industrial Bakery Toppings",
    ],
    packaging: [
      "1 kg & 5 kg HDPE Jars / 4 kg × 6 Bulk Bakery Cans (for Jams)",
      "Customized Bulk Export Packaging (for Tutti Frutti & Hulled Sesame)",
    ],
    specifications: [
      { label: "Hulled Sesame Origin", value: "Gujarat, India (High export demand in Europe)" },
      { label: "Tutti Frutti Base", value: "Quality-assured Dried Papaya" },
      { label: "Quality Standard", value: "FSSC 22000 & HACCP Compliant" },
    ],
  },

  // === FROZEN & IQF PRODUCTS ===
  {
    slug: "iqf-alphonso-totapuri-mango-dices",
    name: "IQF Alphonso & Totapuri Mango Dices",
    category: "iqf-products",
    categoryLabel: "IQF Products",
    brand: "Jadli Foods",
    featured: true,
    shortDescription:
      "Individually Quick Frozen ripe mango cubes in 6×6mm, 10×10mm, and 15×15mm cuts—zero preservatives, firm bite.",
    fullDescription:
      "Crafted from selected ripe Alphonso and Totapuri mangoes, our IQF process freezes individual cubes rapidly so ice crystals remain microscopic, mouthfeel stays firm before thawing, and pieces stay completely free-flowing without clumping.",
    image: "/images/editorial/iqf-dices.jpg",
    varieties: ["IQF Alphonso Mango Dices", "IQF Totapuri Mango Dices"],
    applications: [
      "Smoothie Bowls, Yogurts & Ice Creams",
      "Desserts, Bakery & Confectionery",
      "Foodservice, HORECA & Ready-to-Eat Meals",
    ],
    packaging: [
      "Bulk Food-Grade IQF Export Cartons (Customized buyer weights available)",
    ],
    specifications: [
      { label: "Dice / Chunk Sizes", value: "6×6 mm / 10×10 mm / 15×15 mm" },
      { label: "Color", value: "Bright Yellow" },
      { label: "Texture", value: "Firm before thawing" },
      { label: "Brix", value: "Min 9°" },
      { label: "Acidity", value: "0.8% – 1.6%" },
      { label: "pH", value: "3.5 – 4.0" },
      { label: "Additives & Preservatives", value: "Nil (100% Natural)" },
      { label: "Foreign Matter / Rotten Fruit", value: "Nil" },
      { label: "Blemish Defects", value: "Max 5 / 10 kg" },
    ],
    microbiology: [
      { label: "Total Plate Count", value: "< 10,000 CFU/gm" },
      { label: "Yeast & Mould Count", value: "< 1,000 CFU/gm" },
      { label: "Coliforms", value: "Absent" },
      { label: "Insect / Rodent / Pest", value: "Nil" },
    ],
  },
  {
    slug: "iqf-red-papaya-dices",
    name: "IQF Red Papaya Dices",
    category: "iqf-products",
    categoryLabel: "IQF Products",
    brand: "Jadli Foods",
    shortDescription:
      "Clean, uniform semi-ripe Red Papaya cubes (6×6mm, 10×10mm, 15×15mm), additive-free and ready for tropical blends.",
    fullDescription:
      "Semi-ripe red papayas are sorted, diced to uniform dimensions, and individually quick frozen to lock in vibrant color, typical semi-ripe papaya taste, and crisp texture with zero preservatives or foreign matter.",
    image: "/images/editorial/iqf-dices.jpg",
    applications: [
      "Tropical Fruit Medleys & Frozen Smoothie Packs",
      "Dairy Desserts & Salad Bars",
      "Foodservice & Industrial Fruit Preparations",
    ],
    packaging: [
      "Bulk Food-Grade IQF Export Cartons",
    ],
    specifications: [
      { label: "Dice / Chunk Sizes", value: "6×6 mm / 10×10 mm / 15×15 mm" },
      { label: "Color", value: "Clean, Uniform Red Papaya" },
      { label: "Maturity", value: "Semi-ripe" },
      { label: "Brix", value: "Min 8°" },
      { label: "Acidity", value: "0.10% – 0.24%" },
      { label: "pH", value: "4.5 – 5.0" },
      { label: "Additives & Preservatives", value: "Nil" },
    ],
    microbiology: [
      { label: "Total Plate Count", value: "< 10,000 CFU/gm" },
      { label: "Yeast & Mould Count", value: "< 1,000 CFU/gm" },
      { label: "Coliforms", value: "Absent" },
    ],
  },
  {
    slug: "frozen-fruits-and-pulps",
    name: "Frozen Fruits, Vegetables & Pulps",
    category: "frozen-foods",
    categoryLabel: "Frozen Foods",
    brand: "Jadli Foods",
    shortDescription:
      "Year-round off-season availability of frozen mango, papaya, melon dices, and frozen fruit pulps—preservative-free.",
    fullDescription:
      "Jadli Foods' frozen division halts microbial activity and preserves unaltered natural taste, flavor, and nutrition through rapid low-temperature freezing—delivering frozen fruit pulps, mango dices, papaya dices, melon dices, and seasonal frozen vegetables.",
    image: "/images/editorial/iqf-dices.jpg",
    varieties: [
      "Frozen Mango, Papaya & Melon Dices",
      "Frozen Fruit Pulps",
      "Seasonal Frozen Fruits & Vegetables",
    ],
    applications: [
      "Off-Season Industrial Beverage & Ice Cream Production",
      "HORECA & Catering Operations",
      "International Frozen Retail Distribution",
    ],
    packaging: [
      "Bulk Cold-Chain Export Cartons & Foodservice Packs",
    ],
    specifications: [
      { label: "Preservation Process", value: "Rapid Individual Quick Freezing (IQF)" },
      { label: "Preservatives", value: "Free from chemical preservatives" },
      { label: "Facility Standards", value: "FSSC 22000 & HACCP Certified" },
    ],
  },

  // === PROCESSED FOODS ===
  {
    slug: "processed-foods-range",
    name: "Mansa Processed Foods & Culinary Staples",
    category: "processed-foods",
    categoryLabel: "Processed Foods",
    brand: "Mansa",
    shortDescription:
      "Complete consumer and HORECA range of Mixed Pickles, Squash Drinks, Tomato Sauce, and Canned Fruits.",
    fullDescription:
      "Produced under our flagship 'Mansa' brand and private-label OEM partnerships, our Processed Foods range bridges authentic Himalayan-foothills recipes from our Roorkee facility with international hygiene standards.",
    image: "/images/editorial/mansa-fmcg-showcase.jpg",
    varieties: ["Mixed Pickles", "Squash Drinks", "Tomato Sauce", "Canned Fruits"],
    applications: [
      "Retail Supermarkets & Ethnic Grocery Chains",
      "HORECA, Restaurants & Catering",
      "Private-Label Global Importers",
    ],
    packaging: [
      "Retail Glass Jars & Bottles",
      "HORECA HDPE Jars & 3.1 kg OTS Cans",
    ],
    specifications: [
      { label: "Flagship Brand", value: "Mansa (plus OEM / Private Label)" },
      { label: "Manufacturing Hub", value: "Bhagwanpur, Roorkee, Uttarakhand" },
      { label: "Certification", value: "FSSC 22000, ISO 22000, HACCP & FSSAI" },
    ],
  },

  // === MANSA FMCG: JAMS ===
  {
    slug: "mansa-fruit-jams",
    name: "Mansa Fruit Jams (9 Varieties)",
    category: "jams",
    categoryLabel: "Jams",
    brand: "Mansa",
    featured: true,
    shortDescription:
      "Tempting, fruit-rich jams in Mix Fruit, Mango, Strawberry, Apricot, Pineapple, Apple, Raspberry, Fig & Plum.",
    fullDescription:
      "'MANSA' Fruit Jams are crafted from select orchard fruit varieties under stringent hygienic and quality control. Loved across households, bakeries, and hospitality buffets for pairing with bread, chapattis, custards, and puddings.",
    image: "/images/editorial/bakery-jams.jpg",
    varieties: [
      "Mix Fruit Jam",
      "Mango Jam",
      "Apricot Jam",
      "Strawberry Jam",
      "Pineapple Jam",
      "Apple Jam",
      "Raspberry Jam",
      "Fig Jam",
      "Plum Jam",
    ],
    applications: [
      "Retail Breakfast Spreads (Bread & Chapatti)",
      "Custards, Puddings & Desserts",
      "Bakery & HORECA Breakfast Buffets",
    ],
    packaging: [
      "200g × 12 Glass Bottles",
      "500g × 12 Glass Bottles",
      "1 kg × 12 HDPE Jars",
      "5 kg × 4 HDPE Jars",
      "4 kg × 6 Cans",
    ],
    specifications: [
      { label: "Brand", value: "Mansa" },
      { label: "Flavors Available", value: "9 Fruit Varieties" },
      { label: "Packs", value: "Retail Glass, HORECA HDPE & Bulk Cans" },
    ],
  },

  // === MANSA FMCG: PICKLES & CHUTNEYS ===
  {
    slug: "mansa-pickles-and-chutneys",
    name: "Mansa Pickles & Mango Chutneys",
    category: "pickles-chutneys",
    categoryLabel: "Pickles & Chutneys",
    brand: "Mansa",
    featured: true,
    shortDescription:
      "Authentic Indian Mix, Mango, Lime, Green Chilli, Garlic & Ginger pickles alongside Sweet and Hot & Sweet Mango Chutneys.",
    fullDescription:
      "'MANSA' brings together sorted farm-fresh fruits, vegetables, and authentic Indian spices—retaining traditional homestyle taste while processing in advanced, hygienically controlled facilities in Roorkee.",
    image: "/images/editorial/pickles-chutneys.jpg",
    varieties: [
      "Mix Pickle",
      "Mango Pickle",
      "Lime Pickle",
      "Green Chilli Pickle",
      "Chilli Lime Pickle",
      "Garlic Pickle",
      "Ginger Pickle",
      "Sweet Mango Chutney",
      "Hot and Sweet Mango Chutney",
    ],
    applications: [
      "Everyday Indian & Ethnic Meals",
      "HORECA, QSR & Catering Condiments",
      "Export Retail & Bulk Foodservice",
    ],
    packaging: [
      "400g × 24 Glass Jar / Carton",
      "1 kg × 15 Plastic Jar / Carton",
      "5 kg × 4 Plastic Jar / Carton",
      "20 / 40 kg HDPE Food-Grade Carboys",
    ],
    specifications: [
      { label: "Brand", value: "Mansa" },
      { label: "Pickle Varieties", value: "7+ Traditional Varieties" },
      { label: "Chutney Varieties", value: "Sweet Mango & Hot & Sweet Mango" },
    ],
  },

  // === MANSA FMCG: KETCHUP & SAUCES ===
  {
    slug: "mansa-ketchup-and-sauces",
    name: "Mansa Tomato Ketchup & Culinary Sauces",
    category: "ketchup-sauces",
    categoryLabel: "Ketchup & Sauces",
    brand: "Mansa",
    featured: true,
    shortDescription:
      "Sweet & tangy Tomato Ketchup paired with Green Chilli, Red Chilli, Soya, and Hot & Sweet sauces.",
    fullDescription:
      "Made with finest-quality tomatoes, zestful spices, and condiments, the Mansa Ketchup & Sauces range brings vibrant flavor to snacks, noodles, pizzas, sandwiches, and Indian street food.",
    image: "/images/editorial/mansa-fmcg-showcase.jpg",
    varieties: [
      "Tomato Ketchup",
      "Green Chilli Sauce",
      "Red Chilli Sauce",
      "Soya Sauce",
      "Hot and Sweet Sauce",
    ],
    applications: [
      "Snacks, Samosas, Sandwiches & Burgers",
      "Indo-Chinese Noodles, Stir-Fries & Pizzas",
      "Retail & HORECA Table Condiments",
    ],
    packaging: [
      "1 kg × 12 Bottles / Carton",
      "700g × 12 Bottles / Carton",
      "500g × 12 Bottles / Carton",
      "200g × 24 Bottles / Carton",
    ],
    specifications: [
      { label: "Brand", value: "Mansa" },
      { label: "Pack Sizes", value: "200g, 500g, 700g & 1 kg Bottles" },
      { label: "Processing Standard", value: "ISO 22000 & HACCP Certified" },
    ],
  },

  // === MANSA FMCG: VINEGAR ===
  {
    slug: "mansa-vinegar",
    name: "Mansa White & Black Vinegar",
    category: "vinegar",
    categoryLabel: "Vinegar",
    brand: "Mansa",
    shortDescription:
      "Crisp White Vinegar and rich Black Vinegar bottled for retail kitchens, culinary prep, and HORECA use.",
    fullDescription:
      "Hygienically bottled under the Mansa label, our White and Black Vinegars deliver consistent acidity and clean culinary performance for dressings, marinades, Indo-Chinese cooking, and food preservation.",
    image: "/images/editorial/mansa-fmcg-showcase.jpg",
    varieties: ["White Vinegar", "Black Vinegar"],
    applications: [
      "Marinades, Pickling & Salad Dressings",
      "Asian & Indo-Chinese Culinary Preparation",
      "HORECA & Institutional Kitchens",
    ],
    packaging: [
      "650 ml × 12 Bottles / Carton",
      "180 ml × 24 Bottles / Carton",
    ],
    specifications: [
      { label: "Variants", value: "White Vinegar & Black Vinegar" },
      { label: "Bottle Sizes", value: "180 ml & 650 ml" },
    ],
  },

  // === MANSA FMCG: SQUASH & SYRUPS ===
  {
    slug: "mansa-squash-and-syrups",
    name: "Mansa Fruit Squashes & Aromatic Syrups",
    category: "squash-syrups",
    categoryLabel: "Squash & Syrups",
    brand: "Mansa",
    shortDescription:
      "Refreshing Orange, Litchi & Lemon Squashes alongside traditional Rose and Khus Syrups in 750ml bottles.",
    fullDescription:
      "Crafted to beat the summer heat with authentic fruit taste and floral refreshment, Mansa Squashes (Orange, Litchi, Lemon) and Syrups (Rose, Khus) deliver crisp flavor in every sip for households and hospitality.",
    image: "/images/editorial/squash-syrups.jpg",
    varieties: [
      "Orange Squash",
      "Litchi Squash",
      "Lemon Squash",
      "Rose Syrup",
      "Khus Syrup",
    ],
    applications: [
      "Chilled Summer Cordials & Mocktails",
      "Milkshakes, Falooda & Indian Desserts",
      "Hospitality & Festive Beverage Service",
    ],
    packaging: [
      "750 ml × 12 Bottles / Carton",
    ],
    specifications: [
      { label: "Squash Varieties", value: "Orange, Litchi, Lemon" },
      { label: "Syrup Varieties", value: "Rose, Khus" },
      { label: "Standard Carton", value: "750 ml × 12 Bottles" },
    ],
  },

  // === CANNED FOODS ===
  {
    slug: "mansa-canned-foods",
    name: "Mansa Canned Pulps, Fruits, Murabbas & Specialties",
    category: "canned-foods",
    categoryLabel: "Canned Foods",
    brand: "Mansa",
    featured: true,
    shortDescription:
      "6×3.1 kg OTS cans featuring sweetened & natural mango pulps, fruit cocktail, pineapple slices, murabbas & Sarson Ka Saag.",
    fullDescription:
      "'MANSA' produces an extensive line of hermetically sealed canned foods using sorted and graded raw materials. Combining rich flavor with long ambient shelf stability, our canned range serves global retail, ethnic supermarkets, and HORECA buyers.",
    image: "/images/editorial/canned-tomato.jpg",
    varieties: [
      "Alphonso Mango Pulp",
      "Totapuri Mango Pulp",
      "Sweetened Alphonso / Kesar / Dusseheri Mango Pulp",
      "Guava Pulp",
      "Fruit Cocktail & Fruit Titbits",
      "Pineapple Slice in Syrup",
      "Alphonso Mango Slice in Syrup",
      "Tomato Puree",
      "Amla Murabba & Apple Murabba",
      "Sarson Ka Saag",
    ],
    applications: [
      "International Ethnic & Mainstream Retail",
      "HORECA Desserts, Bakery & Culinary Service",
      "Ready-to-Serve Traditional Indian Dishes",
    ],
    packaging: [
      "6 Cans × 3.1 kg per Carton",
    ],
    specifications: [
      { label: "Can Size", value: "3.1 kg (6 Cans / Carton)" },
      { label: "Range", value: "14+ Canned Varieties (Pulps, Fruits, Murabba, Saag)" },
      { label: "Sealing", value: "Hermetically Sealed Sterilized Cans" },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategoryId | "all"): Product[] {
  if (category === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}
