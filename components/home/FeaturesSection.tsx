"use client";

import { Award, Ruler, Truck } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const features = [
  {
    icon: Award,
    title: "Quality Craftsmanship",
    description:
      "Each frame is made with attention to detail, ensuring durability and a premium finish that lasts for years.",
    color: "from-brand-blue to-brand-navy",
  },
  {
    icon: Ruler,
    title: "Wide Range of Sizes",
    description:
      "From wallet-size to large wall frames, the perfect fit for every photo and every space.",
    color: "from-brand-gold to-[#b8920a]",
  },
  {
    icon: Truck,
    title: "Local Delivery Available",
    description:
      "We deliver across Vaniyambadi and nearby areas. Order in-store or contact us directly.",
    color: "from-brand-navy to-brand-blue",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 md:py-28 bg-white" id="features">
      <div className="container-wide">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em] mb-3">
              Why Choose Us
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy">
              Crafted with Care,{" "}
              <span className="text-gradient">Delivered with Love</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 0.15}>
              <div className="group relative bg-brand-cream rounded-2xl p-8 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border border-brand-blue/5">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <feature.icon size={24} className="text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-brand-navy mb-3">
                  {feature.title}
                </h3>
                <p className="text-brand-charcoal/60 leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-brand-blue/5 to-transparent rounded-tr-2xl rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
