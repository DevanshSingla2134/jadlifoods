"use client";

import React from "react";
import {
  CalendarCheck,
  Layers,
  Cpu,
  ShieldCheck,
  Truck,
  Globe2,
} from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";

const REASONS = [
  {
    icon: CalendarCheck,
    title: "Established Industry Experience",
    description:
      "Over 25 years of food processing mastery since 1999, led by food technologist Mr. R. N. Jadli and Dr. Raghav Jadli.",
    accent: "text-mango",
  },
  {
    icon: Layers,
    title: "Diverse Product Portfolio",
    description:
      "11 specialized divisions spanning aseptic tropical pulps, concentrates, IQF dices, bakery ingredients, and Mansa retail FMCG.",
    accent: "text-leaf",
  },
  {
    icon: Cpu,
    title: "Manufacturing Expertise",
    description:
      "Multi-locational plants in Roorkee, Krishnagiri, and Chittoor featuring 20 MT/hr pulping and 8 MT/hr low-temperature evaporators.",
    accent: "text-orange",
  },
  {
    icon: ShieldCheck,
    title: "Quality-Focused Production",
    description:
      "FSSC 22000, ISO 22000, multi-locational HACCP, US FDA, Halal, and Kosher protocols enforced from farm harvest to final pack.",
    accent: "text-leaf",
  },
  {
    icon: Truck,
    title: "Reliable Supply Capabilities",
    description:
      "Supported by 3,000+ partner farmers and spacious storage, ensuring year-round stock and urgent bulk order fulfillment.",
    accent: "text-mango",
  },
  {
    icon: Globe2,
    title: "Proven Export Experience",
    description:
      "Government of India Star Export House exporting smoothly to 55+ countries with customized packing and air/sea logistics.",
    accent: "text-orange",
  },
];

export function WhyChooseSection() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-leaf block mb-3">
              The Jadli Advantage
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest leading-[1.1]">
              Why Global Food Brands{" "}
              <span className="italic font-normal text-orange">
                Choose Jadli Foods.
              </span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="group h-full rounded-2xl bg-white p-7 border border-forest/10 hover:border-forest/30 hover:shadow-xl hover:shadow-forest/8 transition-all duration-300">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cream border border-forest/10 group-hover:bg-forest group-hover:text-white transition-colors">
                    <Icon className={`h-5 w-5 ${item.accent} group-hover:text-mango transition-colors`} />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-forest mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-charcoal/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
