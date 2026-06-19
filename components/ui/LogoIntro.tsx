"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LogoIntro({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showIntro, setShowIntro] = useState(true);
  const [isWhiteBg, setIsWhiteBg] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleIntroComplete = () => {
    setShowIntro(false);
    sessionStorage.setItem("intro-shown", "1");
  };

  useEffect(() => {
    // Check if intro was already shown this session
    const shown = sessionStorage.getItem("intro-shown");
    if (shown) {
      const timeoutId = setTimeout(() => setShowIntro(false), 0);
      return () => clearTimeout(timeoutId);
    }

    // Fallback timer: in case video fails to load, play, or trigger onEnded,
    // we transition to the main content after 6.5 seconds.
    const fallbackTimer = setTimeout(() => {
      handleIntroComplete();
    }, 6500);

    return () => clearTimeout(fallbackTimer);
  }, []);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      // Transition container background to white when the video flashes to white (approx 3.7s)
      // to avoid black letterboxing on the sides during the white portion of the video on desktop.
      if (videoRef.current.currentTime >= 3.7) {
        setIsWhiteBg(true);
      } else {
        setIsWhiteBg(false);
      }
    }
  };

  return (
    <>
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className={`fixed inset-0 z-[9999] flex items-center justify-center transition-colors duration-300 ${
              isWhiteBg ? "bg-white" : "bg-black"
            }`}
          >
            {!videoError ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <video
                  ref={videoRef}
                  src="/introani.mp4"
                  autoPlay
                  muted
                  playsInline
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={handleIntroComplete}
                  onError={() => setVideoError(true)}
                  className="w-full h-full object-fill"
                />
                
                {/* Skip Button */}
                <button
                  onClick={handleIntroComplete}
                  className={`absolute bottom-8 right-8 px-4 py-2 rounded-full border text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer z-10 ${
                    isWhiteBg
                      ? "border-brand-charcoal/20 text-brand-charcoal hover:bg-brand-charcoal/5"
                      : "border-white/20 text-white hover:bg-white/10"
                  }`}
                >
                  Skip Intro
                </button>
              </div>
            ) : (
              // Fallback UI in case video fails to load
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-brand-blue to-brand-navy border-2 border-brand-gold/30 flex items-center justify-center shadow-2xl shadow-brand-blue/20 animate-pulse">
                  <span className="text-5xl md:text-6xl text-white font-extrabold">M</span>
                </div>
                <h1 className="mt-6 text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  MAYILON <span className="text-brand-blue">FRAMES</span>
                </h1>
                <p className="mt-3 text-brand-gold/70 text-sm tracking-[0.15em] uppercase font-medium">
                  Framing Memories, One Picture at a Time
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main site content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showIntro ? 0 : 1 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.div>
    </>
  );
}

