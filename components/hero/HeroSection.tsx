"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-brand-navy" id="hero">
      {/* Animated gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(26,106,191,0.15),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(212,169,0,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_80%,rgba(26,106,191,0.08),transparent_50%)]" />
      </div>

      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* Content */}
      <div className="container-wide relative z-10 py-28 md:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Text */}
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-6"
            >
              <Sparkles size={14} className="text-brand-gold" />
              <span className="text-brand-gold text-xs font-bold uppercase tracking-[0.15em]">
                Premium Photo Frames
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.05] tracking-tight text-white mb-6"
            >
              Frame Your
              <br />
              <span className="bg-gradient-to-r from-brand-blue via-[#4da3ff] to-brand-gold bg-clip-text text-transparent">
                Memories.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-white/50 leading-relaxed mb-10 max-w-md"
            >
              Premium quality photo frames crafted with care — for every
              precious moment in your life.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-brand-blue text-white font-semibold rounded-full hover:bg-[#2278d4] transition-all duration-300 shadow-lg shadow-brand-blue/25 hover:shadow-xl hover:shadow-brand-blue/30 hover:-translate-y-0.5"
              >
                Explore Our Collection
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <a
                href="https://wa.me/918608860901"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 hover:border-white/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                WhatsApp Us
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="mt-12 flex items-center gap-6"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-brand-gold" />
                <span className="text-white/40 text-xs font-medium">Quality Crafted</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-brand-blue" />
                <span className="text-white/40 text-xs font-medium">Local Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#25D366]" />
                <span className="text-white/40 text-xs font-medium">Custom Sizes</span>
              </div>
            </motion.div>
          </div>

          {/* Right — Frame Showcase */}
          <div className="relative hidden lg:flex items-center justify-center">
            {/* Large hero frame — main centerpiece */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: -3 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative z-20"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              >
                <div className="w-64 h-80 rounded-xl shadow-2xl shadow-black/40 overflow-hidden">
                  <div className="w-full h-full p-3 bg-gradient-to-br from-[#8B4513] to-[#6d3410] rounded-xl">
                    <div className="w-full h-full rounded-lg overflow-hidden relative">
                      <Image
                        src="/images/Girl Asthetic photo.jpg"
                        alt="Single Frame Demo"
                        fill
                        className="object-cover"
                        sizes="256px"
                        priority
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Smaller frame — top right */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="absolute top-4 -right-4 z-30"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              >
                <div className="w-36 h-44 rounded-xl shadow-2xl shadow-black/30 overflow-hidden" style={{ transform: "rotate(8deg)" }}>
                  <div className="w-full h-full p-2 bg-brand-navy rounded-xl">
                    <div className="w-full h-full rounded-lg overflow-hidden relative">
                      <Image
                        src="/images/download.jpg"
                        alt="Collage Frame Demo"
                        fill
                        className="object-cover"
                        sizes="144px"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Smaller frame — bottom left */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="absolute -bottom-6 -left-8 z-10"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
              >
                <div className="w-40 h-52 rounded-xl shadow-2xl shadow-black/30 overflow-hidden" style={{ transform: "rotate(-6deg)" }}>
                  <div className="w-full h-full p-2 bg-gradient-to-br from-brand-gold to-[#b8920a] rounded-xl">
                    <div className="w-full h-full rounded-lg overflow-hidden relative">
                      <Image
                        src="/images/download (1).jpg"
                        alt="Custom Frame Demo"
                        fill
                        className="object-cover"
                        sizes="160px"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Decorative circle behind frames */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.06, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute w-[420px] h-[420px] rounded-full border border-white"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.03, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="absolute w-[520px] h-[520px] rounded-full border border-white"
            />
          </div>

          {/* Mobile frame visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative lg:hidden flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              >
                <div className="w-48 h-60 rounded-xl shadow-2xl shadow-black/40 overflow-hidden" style={{ transform: "rotate(-4deg)" }}>
                  <div className="w-full h-full p-2.5 bg-gradient-to-br from-[#8B4513] to-[#6d3410] rounded-xl">
                    <div className="w-full h-full rounded-lg overflow-hidden relative">
                      <Image
                        src="/images/Girl Asthetic photo.jpg"
                        alt="Single Frame Demo"
                        fill
                        className="object-cover"
                        sizes="192px"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-4 -right-10"
              >
                <div className="w-36 h-44 rounded-xl shadow-2xl shadow-black/30 overflow-hidden" style={{ transform: "rotate(6deg)" }}>
                  <div className="w-full h-full p-2 bg-brand-navy rounded-xl">
                    <div className="w-full h-full rounded-lg overflow-hidden relative">
                      <Image
                        src="/images/download.jpg"
                        alt="Collage Frame Demo"
                        fill
                        className="object-cover"
                        sizes="144px"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/30 uppercase tracking-wider">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 rounded-full border-2 border-white/15 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-white/25" />
        </motion.div>
      </motion.div>
    </section>
  );
}
