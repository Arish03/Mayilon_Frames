"use client";

import { motion } from "framer-motion";
import ProductCard from "@/components/products/ProductCard";
import ScrollReveal from "@/components/ui/ScrollReveal";

const categories = [
  {
    id: "single",
    title: "Single Photo Frames",
    description:
      "Classic and clean frames for individual portraits, school photos, and ID-size pictures. Available in wood, plastic, and metal finishes.",
    gradient: "from-[#8B4513] via-[#a0622e] to-[#6d3410]",
    image: "/images/single frame product.jpg",
  },
  {
    id: "collage",
    title: "Collage Frames",
    description:
      "Showcase multiple memories in one beautiful frame. Ideal for family photos, trips, and special occasions. Various layouts available.",
    gradient: "from-brand-navy via-[#2a3a5c] to-brand-blue",
    image: "/images/Photo Collage Template.jpg",
  },
  {
    id: "wall",
    title: "Wall Frames",
    description:
      "Large format frames for a statement wall. Perfect for wedding portraits, group photos, and panoramic prints.",
    gradient: "from-[#d4a900] via-[#e6be00] to-[#b8920a]",
    image: "/images/wall-frames.jpg",
  },
  {
    id: "tabletop",
    title: "Tabletop Frames",
    description:
      "Compact, elegant frames for desk, shelf, or bedside table. Available with easel back or swing stand.",
    gradient: "from-[#5c3317] via-[#7a4a2e] to-[#3d200e]",
    image: "/images/Tabletop Picture.jpg",
  },
  {
    id: "custom",
    title: "Custom Size Frames",
    description:
      "Tailored to your exact requirements. Any size, any material, any finish. Contact us for a personalized quote.",
    gradient: "from-brand-blue via-[#2578d1] to-brand-navy",
    image: "/images/custom-frames.jpg",
  },
   { 
    id: "multi",
    title: "Multi-Photo Frames",
    description:
      "Showcase multiple memories in one beautiful frame. Ideal for family photos, trips, and special occasions. Various layouts available.",
    gradient: "from-brand-navy via-[#2a3a5c] to-brand-blue",
    image: "/images/Multi Aperture Photo.jpg",
  },
];

export default function ProductsContent() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute border border-white rounded"
              style={{
                width: `${60 + i * 20}px`,
                height: `${80 + i * 25}px`,
                top: `${10 + i * 15}%`,
                left: `${5 + i * 16}%`,
                transform: `rotate(${-15 + i * 8}deg)`,
              }}
            />
          ))}
        </div>

        <div className="container-wide relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em] mb-4">
              Our Collection
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6">
              Premium{" "}
              <span className="text-brand-blue">Photo Frames</span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed">
              From classic singles to custom creations — find the perfect frame
              for every memory.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 md:py-28 bg-brand-cream">
        <div className="container-wide">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em] mb-3">
                Browse Categories
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-navy">
                Choose Your{" "}
                <span className="text-gradient">Perfect Frame</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat, i) => (
              <div key={cat.id} id={cat.id}>
                <ProductCard
                  title={cat.title}
                  description={cat.description}
                  gradient={cat.gradient}
                  image={cat.image}
                  index={i}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
