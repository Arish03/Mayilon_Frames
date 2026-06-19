"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Image from "next/image";

interface ProductCardProps {
  title: string;
  description: string;
  gradient: string;
  image?: string; // Path to product image e.g. "/images/single-frames.jpg"
  index: number;
}

export default function ProductCard({
  title,
  description,
  gradient,
  image,
  index,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white border border-brand-blue/5">
        {/* Product Image — falls back to gradient if no image provided */}
        <div className="aspect-[4/3] relative overflow-hidden">
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div
              className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center`}
            >
              <span className="text-white/30 text-sm font-medium">
                Photo Coming Soon
              </span>
            </div>
          )}
          {/* Shine effect on hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
            {title}
          </h3>
          <p className="text-brand-charcoal/60 text-sm leading-relaxed mb-5">
            {description}
          </p>
          <a
            href={`https://wa.me/918608860901?text=${encodeURIComponent(
              `Hi, I'm interested in ${title}. Could you share more details?`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white text-sm font-semibold rounded-full hover:bg-[#1ebe5d] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            <MessageCircle size={16} />
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </motion.div>
  );
}
