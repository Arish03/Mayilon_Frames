"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const faqs = [
  {
    question: "What types of photo frames do you offer?",
    answer:
      "We offer a wide range including single photo frames, collage frames, wall frames, tabletop frames, and custom size frames. Our materials include wood, plastic, and metal finishes in various colors and styles.",
  },
  {
    question: "Do you offer custom size frames?",
    answer:
      "Yes! We specialize in custom-sized frames tailored to your exact requirements. Just share the dimensions and your preferred material, and we'll create the perfect frame for you. Contact us on WhatsApp for a quick quote.",
  },
  {
    question: "Do you deliver frames?",
    answer:
      "Yes, we offer local delivery across Vaniyambadi and nearby areas including Ambur and Tirupathur. For delivery details and charges, please contact us directly on phone or WhatsApp.",
  },
  {
    question: "What are your working hours?",
    answer:
      "We are open Monday to Saturday, 9:00 AM to 7:00 PM. We are closed on Sundays. Feel free to call or WhatsApp us anytime — we'll respond as soon as possible.",
  },
  {
    question: "How long does it take to get a custom frame?",
    answer:
      "Standard custom frames are typically ready within 2-3 working days. Complex or large orders may take up to 5 working days. We'll give you an exact timeline when you place the order.",
  },
  {
    question: "Can I see samples before ordering?",
    answer:
      "Absolutely! Visit our store near Sakthi Cinemas, Cutchery Road, Vaniyambadi to see our full collection in person. We have display samples of all frame types, materials, and finishes.",
  },
];

function FAQItem({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ScrollReveal delay={index * 0.08}>
      <div className="border border-brand-blue/8 rounded-xl overflow-hidden bg-white hover:shadow-md transition-shadow">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left"
          aria-expanded={isOpen}
        >
          <span className="text-brand-navy font-semibold text-base pr-4">
            {question}
          </span>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="shrink-0"
          >
            <ChevronDown
              size={20}
              className={`transition-colors ${
                isOpen ? "text-brand-blue" : "text-brand-charcoal/30"
              }`}
            />
          </motion.div>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0">
                <div className="w-full h-px bg-brand-blue/8 mb-4" />
                <p className="text-brand-charcoal/60 leading-relaxed text-sm">
                  {answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ScrollReveal>
  );
}

export default function FAQSection() {
  return (
    <section className="py-20 md:py-28 bg-brand-cream" id="faq">
      <div className="container-wide">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em] mb-3">
              Got Questions?
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy">
              Frequently Asked{" "}
              <span className="text-gradient">Questions</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              question={faq.question}
              answer={faq.answer}
              index={i}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal delay={0.4}>
          <div className="text-center mt-12">
            <p className="text-brand-charcoal/50 text-sm mb-3">
              Still have questions?
            </p>
            <a
              href="https://wa.me/918608806901?text=Hi%2C%20I%20have%20a%20question%20about%20your%20frames."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-blue text-white text-sm font-semibold rounded-full hover:bg-brand-navy transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Ask Us on WhatsApp
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
