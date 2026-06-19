"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya R.",
    location: "Vaniyambadi",
    text: "Mayilon Frames did an amazing job with our wedding portrait. The frame quality is outstanding and it looks beautiful on our wall. Highly recommended!",
    rating: 5,
  },
  {
    name: "Karthik M.",
    location: "Ambur",
    text: "I ordered a collage frame for my parents' anniversary. They loved it! The attention to detail and finishing is top-notch. Will definitely come back.",
    rating: 5,
  },
  {
    name: "Lakshmi S.",
    location: "Vaniyambadi",
    text: "Great variety of frames at reasonable prices. The owner is very helpful and guided me to pick the perfect frame for my son's school photo.",
    rating: 5,
  },
  {
    name: "Arun K.",
    location: "Tirupathur",
    text: "Got custom-sized frames for my office. Perfect fit and premium finish. Fast delivery too. Best frame shop in the area!",
    rating: 5,
  },
  {
    name: "Deepa V.",
    location: "Vaniyambadi",
    text: "I've been a regular customer for over two years now. Every frame I've bought has been excellent quality. They truly care about their work.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(
    () => setCurrent((c) => (c + 1) % testimonials.length),
    []
  );
  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length),
    []
  );

  // Auto-advance every 3 seconds
  useEffect(() => {
    const interval = setInterval(next, 3000);
    return () => clearInterval(interval);
  }, [next]);

  const testimonial = testimonials[current];

  return (
    <section className="py-20 md:py-28 bg-brand-navy relative overflow-hidden" id="testimonials">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 opacity-5">
        <Quote size={200} className="text-white" />
      </div>
      <div className="absolute bottom-10 right-10 opacity-5 rotate-180">
        <Quote size={150} className="text-white" />
      </div>

      <div className="container-wide relative z-10">
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em] mb-3"
          >
            What People Say
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-white"
          >
            Customer{" "}
            <span className="bg-gradient-to-r from-brand-blue to-brand-gold bg-clip-text text-transparent">
              Reviews
            </span>
          </motion.h2>
        </div>

        {/* Carousel */}
        <div className="max-w-2xl mx-auto">
          <div className="relative min-h-[260px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full"
              >
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-10 text-center">
                  {/* Stars */}
                  <div className="flex items-center justify-center gap-1 mb-5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className="text-brand-gold fill-brand-gold"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-white/80 text-lg leading-relaxed mb-6 italic">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>

                  {/* Author */}
                  <div>
                    <p className="text-white font-bold text-base">
                      {testimonial.name}
                    </p>
                    <p className="text-white/40 text-sm">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-8 bg-brand-gold"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
