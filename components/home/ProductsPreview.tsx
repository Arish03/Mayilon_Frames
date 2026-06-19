"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const categories = [
  {
    title: "Single Photo Frames",
    description: "Classic and clean frames for individual portraits.",
    gradient: "from-[#8B4513] via-[#a0622e] to-[#6d3410]",
    image: "/images/single frame product.jpg",
  },
  {
    title: "Collage Frames",
    description: "Showcase multiple memories in one beautiful frame.",
    gradient: "from-brand-navy via-[#2a3a5c] to-brand-blue",
    image: "/images/collage-frames.jpg",
  },
  {
    title: "Wall Frames",
    description: "Large format frames for a statement wall.",
    gradient: "from-[#d4a900] via-[#e6be00] to-[#b8920a]",
    image: "/images/wall-frames.jpg",
  },
  {
    title: "Custom Size Frames",
    description: "Tailored to your exact requirements.",
    gradient: "from-brand-blue via-[#2578d1] to-brand-navy",
    image: "/images/custom-frames.jpg",
  },
];

export default function ProductsPreview() {
  const router = useRouter();
  return (
    <section className="py-20 md:py-28 bg-brand-cream" id="products-preview">
      <div className="container-wide">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em] mb-3">
              Our Collection
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy">
              Explore Our{" "}
              <span className="text-gradient">Frame Categories</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <ScrollReveal key={cat.title} delay={i * 0.1}>
              <div
                onClick={() => router.push("/products")}
                className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              >
                <div className={`aspect-[3/4] relative overflow-hidden`}>
                  {cat.image ? (
                    <Image
                      src={cat.image}
                      alt={cat.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${cat.gradient} flex items-center justify-center`}>
                      <span className="text-white/30 text-sm">Photo Coming Soon</span>
                    </div>
                  )}
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-white text-lg font-bold mb-1">
                    {cat.title}
                  </h3>
                  <p className="text-white/60 text-sm mb-4">
                    {cat.description}
                  </p>
                  <a
                    href="https://wa.me/918608860901"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#25D366] hover:text-white transition-colors"
                  >
                    <MessageCircle size={16} />
                    Enquire on WhatsApp
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4}>
          <div className="text-center mt-12">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 px-7 py-3.5 bg-brand-navy text-white font-semibold rounded-full hover:bg-brand-blue transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              View All Products
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
