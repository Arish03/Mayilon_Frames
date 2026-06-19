"use client";

import { motion } from "framer-motion";
import { Heart, Star, Users, Target, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Image from "next/image";
import Link from "next/link";

const values = [
  {
    icon: Heart,
    title: "Passion",
    description: "Every frame we create is made with genuine love for the craft.",
  },
  {
    icon: Star,
    title: "Quality",
    description: "We use premium materials that ensure your frames last a lifetime.",
  },
  {
    icon: Users,
    title: "Community",
    description: "We're proud to serve Vaniyambadi and surrounding areas with honest service.",
  },
  {
    icon: Target,
    title: "Precision",
    description: "Custom sizes cut to exact specifications for a perfect fit every time.",
  },
];

export default function AboutContent() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-brand-navy overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-48 h-64 border-2 border-white rounded-lg rotate-12" />
          <div className="absolute bottom-10 right-20 w-36 h-48 border-2 border-white rounded-lg -rotate-6" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 border-2 border-brand-gold rounded-lg rotate-3" />
        </div>

        <div className="container-wide relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em] mb-3">
              About Us
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6">
              Our Story &{" "}
              <span className="text-brand-blue">Mission</span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed">
              Memories deserve the best — and so do you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div>
                <p className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em] mb-3">
                  Our Journey
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-6">
                  Welcome to{" "}
                  <span className="text-gradient">Mayilon Frames</span>
                </h2>
                <div className="space-y-4 text-brand-charcoal/70 leading-relaxed">
                  <p>
                    Welcome to Mayilon Frames, your trusted local photo frame shop
                    in Vaniyambadi. We started with a simple mission: to help
                    families preserve their most cherished memories in frames that
                    are as beautiful as the moments they hold.
                  </p>
                  <p>
                    Over the years we have built a reputation for quality, variety,
                    and honest service. We take pride in being a local business that
                    genuinely cares about our customers.
                  </p>
                  <p>
                    From single photo frames to large wall frames, collage displays
                    to custom-sized creations, we offer a wide range of options to
                    suit every need and every budget.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              {/* TODO: Replace with a real photo of the shop or owner */}
              <div className="relative max-w-xs sm:max-w-sm mx-auto w-full">
                <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-brand-blue/10 via-brand-cream to-brand-gold/10 relative flex items-center justify-center overflow-hidden shadow-2xl group">
                  <Image
                    src="/images/owner.jpeg"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    alt="Dinesh.S — Owner, Mayilon Frames"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-center translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex flex-col items-center">
                    <h3 className="text-2xl font-bold text-white mb-1">
                      DINESH S
                    </h3>
                    <p className="text-brand-gold text-sm font-medium mb-4">
                      Founder & Owner
                    </p>
                    <Link href="/founder-portfolio.html" className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-gold text-brand-navy rounded-full font-bold hover:bg-white transition-colors duration-300 text-sm shadow-lg">
                      View My Portfolio
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
                {/* Decorative frame border */}
                <div className="absolute -inset-3 border-2 border-brand-gold/20 rounded-2xl -z-10 rotate-2" />
                <div className="absolute -inset-6 border-2 border-brand-blue/10 rounded-2xl -z-20 -rotate-1" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 md:py-28 bg-brand-cream">
        <div className="container-wide">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em] mb-3">
                What Drives Us
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-navy">
                Our <span className="text-gradient">Values</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.1}>
                <div className="group text-center p-8 bg-white rounded-2xl border border-brand-blue/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-blue to-brand-navy flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <value.icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-brand-navy mb-2">
                    {value.title}
                  </h3>
                  <p className="text-brand-charcoal/60 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
