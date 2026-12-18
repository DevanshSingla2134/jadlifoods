export interface Facility {
  id: string;
  name: string;
  role: string;
  region: string;
  address: string;
  phone: string;
  fax?: string;
  highlights: string[];
  mapQuery: string;
}

export interface ExportRegion {
  id: string;
  name: string;
  description: string;
  markets: string;
  coordinates: { x: number; y: number };
}

export const COMPANY_INFO = {
  name: "Jadli Foods (India) Pvt. Ltd.",
  shortName: "Jadli Foods",
  brandName: "Mansa",
  brandTagline: "Man Chaha Swaad",
  establishedYear: 1999,
  status: "Government of India Recognized Star Status Manufacturer Export House",
  leadership: {
    mdCeo: "Mr. R. N. Jadli",
    mdBio: "Managing Director & CEO — veteran food technologist and processed-food analyst leading Jadli Foods since 1999.",
    director: "Dr. Raghav Jadli",
    directorBio: "Director — spearheading international trade, processing innovation, and global client partnerships.",
  },
  coreValues: ["Dignity", "Trust", "Respect", "Fair Business Practice"],
  emails: {
    primary: "salesandmarketing@jadlifoods.net",
    export: "export@jadlifoods.net",
    info: "info@jadlifoods.net",
    commercial: "commercial@jadlifoods.net",
  },
  phones: {
    headOffice: "+91-11-27555459/60/61",
    headOfficeTelHref: "tel:+911127555459",
    fax: "+91-11-27555462",
    mobile: "+91 9667006053",
    mobileHref: "tel:+919667006053",
    whatsappHref: "https://wa.me/919667006053",
  },
  socials: {
    linkedin: "https://www.linkedin.com/company/jadlifoods/",
    instagram: "https://www.instagram.com/jadlifoods_mansa/",
    facebook: "https://www.facebook.com/jadlifoodsindia",
    facebookMansa: "https://www.facebook.com/MansaNatureGift",
    twitter: "https://twitter.com/FoodsJadli",
    youtubeIntro: "https://www.youtube.com/watch?v=MqdjtbDBFck",
  },
  catalogues: {
    international: "https://www.jadlifoods.com/pdf/International%20Catalogue.pdf",
    mansa: "https://www.jadlifoods.com/pdf/Mansa%20Catalogue.pdf",
  },
  stats: [
    {
      value: 1999,
      suffix: "",
      prefix: "Est. ",
      label: "Year Established",
      detail: "Over two decades of excellence in food processing & global exports",
      isYear: true,
    },
    {
      value: 55,
      suffix: "+",
      prefix: "",
      label: "Countries Exported",
      detail: "Serving industrial, HORECA, and retail partners across continents",
    },
    {
      value: 3000,
      suffix: "+",
      prefix: "",
      label: "Partner Farmers",
      detail: "Direct orchard & agricultural sourcing supported by field agronomists",
    },
    {
      value: 450,
      suffix: "+",
      prefix: "",
      label: "Global Customers",
      detail: "Trusted by beverage, dairy, bakery, and foodservice leaders worldwide",
    },
  ],
  sourcingRegions: [
    { region: "Ratnagiri", specialty: "Alphonso Mangoes" },
    { region: "Mysore", specialty: "Tropical Mangoes & Guavas" },
    { region: "South Gujarat", specialty: "Kesar Mangoes & Hulled Sesame" },
    { region: "Krishnagiri", specialty: "Totapuri Mangoes & Tomatoes" },
    { region: "Chittoor", specialty: "Aseptic Tropical Pulps" },
    { region: "Shimla", specialty: "Temperate Stone Fruits & Apples" },
    { region: "Jammu & Kashmir", specialty: "Apricots & Orchard Produce" },
    { region: "Meerut", specialty: "Seasonal Vegetables & Condiments" },
    { region: "Lucknow", specialty: "Dusseheri Mangoes & Guavas" },
    { region: "Assam", specialty: "Pineapples & Tropical Produce" },
  ],
  facilities: [
    {
      id: "head-office",
      name: "Corporate Headquarters",
      role: "Global Trade, Commercial & Quality Governance",
      region: "New Delhi, India",
      address: "219, R. G. Complex-II, Plot No. 5, Sector-14, Rohini, New Delhi - 110085, India",
      phone: "+91-11-27555459 / 60 / 61",
      fax: "+91-11-27555462",
      highlights: [
        "Centralized export documentation & logistics coordination (Air, Sea & Cargo)",
        "Dedicated commercial & international client servicing desk",
        "Private-label & customized bulk packaging advisory",
      ],
      mapQuery: "Jadli+Foods+India+Pvt+Ltd+Rohini+Sector+14+Delhi",
    },
    {
      id: "roorkee-unit",
      name: "Roorkee Manufacturing Unit",
      role: "North India Processing & Mansa FMCG Hub",
      region: "Bhagwanpur, Roorkee, Uttarakhand",
      address: "Delhi-Dehradun National Highway, Bhagwanpur, Roorkee, Uttarakhand, India",
      phone: "+91-1332-235332 / 333",
      highlights: [
        "Crafted in the foothills of the Himalayas with pure regional produce",
        "Produces Mansa fruit jams, pickles, chutneys, ketchup, sauces, squashes, syrups & canned goods",
        "Multi-locational HACCP accredited sterile canning & bottling lines",
      ],
      mapQuery: "Bhagwanpur+Roorkee+Uttarakhand+India",
    },
    {
      id: "krishnagiri-unit",
      name: "Krishnagiri Processing Plant",
      role: "South India Aseptic Pulp, Concentrate & IQF Hub",
      region: "Krishnagiri, Tamil Nadu",
      address: "35/3B Akalapuram, Kottapeta Village, Krishnagiri - 635001, Tamil Nadu, India",
      phone: "+91-4343-233730",
      highlights: [
        "20 MT/hour Mango Pulp processing line & 8 MT/hour Mix Flow Double-Effect Evaporator for concentrates",
        "Pre-sterilized Aseptic Drum filling, Canning & IQF freezing capabilities",
        "Audited for ISO 22000, FSSC 22000, Kosher (STAR-K), and Halal India standards",
      ],
      mapQuery: "Krishnagiri+Tamil+Nadu+635001+India",
    },
    {
      id: "chittoor-unit",
      name: "Global Farm Fresh Pvt. Ltd.",
      role: "Subsidiary Unit — Aseptic Pulps & Purees",
      region: "Chittoor District, Andhra Pradesh",
      address: "Sujatha Nagar, Konnereddy Village, Erracheruvupalli Post, Puthalapattu Mandal, Chittoor District, Andhra Pradesh - 517124, India",
      phone: "+91-11-27555459",
      highlights: [
        "Located in India's premier Totapuri & tropical fruit growing belt",
        "Controlled ripening chambers, washing, destoning & aseptic bag-in-drum lines",
        "Supports bulk urgent international FCL orders year-round",
      ],
      mapQuery: "Puthalapattu+Chittoor+Andhra+Pradesh+517124+India",
    },
  ] satisfies Facility[],
  exportRegions: [
    {
      id: "europe",
      name: "Europe",
      description: "Supplying aseptic tropical fruit purees, concentrates, IQF dices, and hulled sesame seeds to European beverage, dairy, and bakery manufacturers.",
      markets: "Germany, Western & Central Europe (Regular Anuga Cologne & SIAL Paris exhibitor)",
      coordinates: { x: 49, y: 24 },
    },
    {
      id: "middle-east",
      name: "Gulf & Middle East",
      description: "Key destination for Alphonso & Totapuri mango pulps, guava concentrates, and Mansa FMCG condiments with Halal-certified processing.",
      markets: "UAE, Saudi Arabia & GCC Markets (Regular Gulfood Dubai exhibitor)",
      coordinates: { x: 59, y: 44 },
    },
    {
      id: "north-america",
      name: "North America",
      description: "US FDA registered & Kosher certified fruit pulps, ethnic pickles, chutneys, and canned delicacies for industrial and retail partners.",
      markets: "Select North American Industrial & Ethnic Retail Importers",
      coordinates: { x: 20, y: 31 },
    },
    {
      id: "africa",
      name: "North & West Africa",
      description: "High-volume 20' FCL aseptic mango & guava concentrates serving juice bottlers and nectar brands across North and West Africa.",
      markets: "North African & West African Beverage Bottlers",
      coordinates: { x: 47, y: 49 },
    },
    {
      id: "far-east",
      name: "China & Far East",
      description: "Exporting tropical pulps, frozen IQF dices, and natural concentrates to Asian food and beverage formulators (Foodex Japan participant).",
      markets: "China, Japan & Far East Markets",
      coordinates: { x: 80, y: 35 },
    },
    {
      id: "subcontinent",
      name: "Indian Subcontinent & Domestic",
      description: "Dual strength across domestic B2B ingredient buyers, HORECA, and Mansa consumer retail channels alongside neighboring subcontinent exports.",
      markets: "India & Subcontinent Markets",
      coordinates: { x: 69, y: 47 },
    },
  ] satisfies ExportRegion[],
  notableGlobalClients: ["PepsiCo", "Unilever", "Nestlé", "Del Monte", "RC Cola"],
  manufacturingSteps: [
    {
      step: "01",
      title: "Raw Material Selection & Farm Sourcing",
      description:
        "Guided by 3,000+ partner farmers and field agronomists across Ratnagiri, Krishnagiri, Chittoor, Mysore, South Gujarat, Shimla, and Assam, mature fruits are harvested at peak Brix and inspected before transport.",
    },
    {
      step: "02",
      title: "Controlled Ripening & Multi-Stage Washing",
      description:
        "Fruits undergo grading, multi-stage hygienic washing, and controlled ripening in dedicated chambers so every batch achieves uniform natural colour, aroma, and sweetness without chemical ripening.",
    },
    {
      step: "03",
      title: "Precision Processing, Pulping & Evaporation",
      description:
        "Automated destoning, blanching, homogenization, and fine sieving (1/32\" or 1/48\" mesh) feed into our 20 MT/hr pulping lines and 8 MT/hr Mix Flow Double-Effect Evaporator operating at low temperatures to lock in fresh organoleptic notes.",
    },
    {
      step: "04",
      title: "Multi-Tier Quality & Microbiological Control",
      description:
        "Food technologists and microbiologists enforce FSSC 22000 and HACCP protocols at every checkpoint—verifying Brix, acidity, pH, Bostwick consistency, pesticide residue absence, and zero coliform/pathogen counts.",
    },
    {
      step: "05",
      title: "Sterile Aseptic, IQF, Canning & Retail Packing",
      description:
        "Products are sealed in pre-sterilized aseptic bags inside 215–228 kg MS drums, hermetically sealed 3.1 kg OTS cans, Individual Quick Freezing (-18°C) cartons, or Mansa consumer glass jars and bottles.",
    },
    {
      step: "06",
      title: "Global Containerization & Export Logistics",
      description:
        "From 20' FCL container loading (72–80 drums or 1,000 cartons per container) to air and sea cargo dispatch, our New Delhi export desk ensures on-time delivery to 55+ countries worldwide.",
    },
  ],
};
