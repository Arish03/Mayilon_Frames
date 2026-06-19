"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Tag, Sparkles, Gift, Percent, MessageCircle, Copy, Check } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const offers = [
  {
    icon: Gift,
    badge: "Wedding Combo",
    title: "15% OFF Multi-Frame Sets",
    description: "Get flat 15% off when you order 3 or more large wall frames (sizes 12x18 and above) for your wedding memories.",
    code: "WEDDING15",
    whatsappText: "Hi! I'm interested in the Wedding Combo offer (15% OFF on 3 or more wall frames). Please share more details.",
    color: "from-brand-blue to-brand-navy",
  },
  {
    icon: Sparkles,
    badge: "Collage Special",
    title: "Buy 2 Collage, Get 1 Tabletop Free",
    description: "Order any two collage frames to display your travel or family memories, and get a premium tabletop frame absolutely free.",
    code: "COLLAGETABLE",
    whatsappText: "Hi! I'd like to claim the Collage Special offer (Buy 2 Collage, Get 1 Tabletop Free). Let me know the next steps.",
    color: "from-brand-gold to-[#b8920a]",
  },
  {
    icon: Percent,
    badge: "New Customer",
    title: "Flat 5% OFF First Purchase",
    description: "New to Mayilon Frames? Welcome! Enjoy a direct 5% discount on your first order of any premium photo frames.",
    code: "WELCOME5",
    whatsappText: "Hi! I'm a new customer and I want to claim the Flat 5% OFF First Purchase offer.",
    color: "from-[#25D366] to-[#1ebe5d]",
  },
  {
    icon: Tag,
    badge: "Festive Season",
    title: "Flat 10% OFF Above ₹1,500",
    description: "Celebrate this season with premium memories. Get 10% discount on all purchases with a cart value exceeding ₹1,500.",
    code: "FESTIVE10",
    whatsappText: "Hi! I'm interested in the Festive Season offer (10% OFF on orders above ₹1500). Please check my order.",
    color: "from-[#8B4513] to-[#6d3410]",
  },
];

export default function OffersContent() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-brand-navy overflow-hidden">
        {/* Decorative background grids */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-48 h-64 border-2 border-white rounded-lg rotate-12" />
          <div className="absolute bottom-10 right-20 w-36 h-48 border-2 border-brand-gold rounded-lg -rotate-6" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-brand-blue rotate-45" />
        </div>

        <div className="container-wide relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em] mb-4">
              Exclusive Deals
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6">
              Our Active{" "}
              <span className="text-brand-blue">Offers</span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed">
              Wrap your precious memories in premium craftsmanship. Claim these limited-time deals on your next order.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Offers Grid */}
      <section className="py-20 md:py-28 bg-brand-cream">
        <div className="container-wide">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em] mb-3">
                Grab Yours Today
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-navy">
                Handcrafted Quality,{" "}
                <span className="text-gradient">Best Prices</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {offers.map((offer, i) => (
              <ScrollReveal key={offer.title} delay={i * 0.15}>
                <div className="group relative bg-white rounded-3xl p-8 border border-brand-blue/5 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 flex flex-col justify-between h-full overflow-hidden">
                  
                  {/* Decorative card gradient tag */}
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${offer.color} opacity-10 rounded-bl-[100px] transition-transform duration-500 group-hover:scale-110`} />

                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${offer.color} flex items-center justify-center shadow-lg`}>
                        <offer.icon className="text-white" size={24} />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-gold bg-brand-gold/10 px-3.5 py-1.5 rounded-full border border-brand-gold/20">
                        {offer.badge}
                      </span>
                    </div>

                    {/* Title & Desc */}
                    <h3 className="text-2xl font-bold text-brand-navy mb-3 group-hover:text-brand-blue transition-colors">
                      {offer.title}
                    </h3>
                    <p className="text-brand-charcoal/70 text-sm leading-relaxed mb-6">
                      {offer.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="border-t border-brand-charcoal/10 pt-6 mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                    {/* Coupon Code Block */}
                    <div className="flex items-center justify-between bg-brand-cream border border-brand-charcoal/5 rounded-xl px-4 py-2.5">
                      <div className="mr-3">
                        <p className="text-[10px] uppercase font-bold text-brand-charcoal/40 tracking-wider">
                          Promo Code
                        </p>
                        <span className="text-sm font-extrabold text-brand-navy font-mono">
                          {offer.code}
                        </span>
                      </div>
                      <button
                        onClick={() => copyToClipboard(offer.code)}
                        className="p-1.5 hover:bg-white rounded-lg transition-colors text-brand-charcoal/60 hover:text-brand-blue"
                        title="Copy coupon code"
                      >
                        {copiedCode === offer.code ? (
                          <Check size={16} className="text-green-600 animate-scale-up" />
                        ) : (
                          <Copy size={16} />
                        )}
                      </button>
                    </div>

                    {/* Claim Button */}
                    <a
                      href={`https://wa.me/918608806901?text=${encodeURIComponent(offer.whatsappText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#1ebe5d] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                    >
                      <MessageCircle size={18} />
                      Claim on WhatsApp
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Special Custom Rate Box */}
          <ScrollReveal delay={0.3}>
            <div className="mt-16 bg-brand-navy text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl">
              {/* Decorative accent */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(212,169,0,0.15),transparent_50%)]" />
              
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="max-w-2xl">
                  <h3 className="text-2xl md:text-3xl font-extrabold mb-4 text-white">
                    Need Custom Framing or Bulk Orders?
                  </h3>
                  <p className="text-white/70 text-sm md:text-base leading-relaxed">
                    Have unique frame dimensions or looking for bulk frame printing for events, offices, or galleries? Contact us directly. We offer customized special discounted pricing and corporate packages with free delivery in Vaniyambadi.
                  </p>
                </div>
                <a
                  href="https://wa.me/918608806901?text=Hi!%20I'm%20looking%20for%20a%20custom%20price%20quote%20on%20bulk/custom%20photo%20framing."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap inline-flex items-center gap-2.5 px-8 py-4 bg-brand-blue text-white font-bold rounded-full hover:bg-brand-gold hover:text-brand-navy transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  <MessageCircle size={20} />
                  Get a Free Quote
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
