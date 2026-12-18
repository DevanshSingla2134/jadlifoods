import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ClientProviders } from "@/components/layout/ClientProviders";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Jadli Foods (India) Pvt. Ltd. | Fruit Pulps, Concentrates, IQF & Mansa FMCG",
    template: "%s | Jadli Foods (India) Pvt. Ltd.",
  },
  description:
    "Established in 1999, Jadli Foods (India) Pvt. Ltd. is a Star Export House and FSSC 22000 certified manufacturer & exporter of Alphonso & Totapuri mango pulps, fruit concentrates, IQF products, and Mansa FMCG foods across 55+ countries.",
  keywords: [
    "Jadli Foods",
    "Mansa FMCG",
    "Alphonso Mango Pulp",
    "Totapuri Mango Concentrate",
    "Fruit Pulp Exporter India",
    "IQF Mango Dices",
    "FSSC 22000 Fruit Processing",
    "Guava Pulp",
    "Tamarind Concentrate",
  ],
  openGraph: {
    title: "Jadli Foods (India) Pvt. Ltd. — From Nature's Finest Harvests to the World's Finest Foods",
    description:
      "Delivering premium fruit pulps, concentrates, IQF produce, and Mansa FMCG products with uncompromising quality since 1999.",
    type: "website",
    locale: "en_US",
    siteName: "Jadli Foods (India) Pvt. Ltd.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal font-sans">
        <ClientProviders>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ClientProviders>
      </body>
    </html>
  );
}
