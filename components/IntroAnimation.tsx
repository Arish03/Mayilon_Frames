"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function IntroAnimation() {
  const [showIntro, setShowIntro] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("LOADING...");

  const handleIntroComplete = () => {
    setShowIntro(false);
    sessionStorage.setItem("mayilon_intro_shown", "true");
    document.documentElement.classList.remove("intro-pending");
    document.body.style.overflow = "";
  };

  useEffect(() => {
    // Check if the HTML element has the intro-pending class
    const isPending = document.documentElement.classList.contains("intro-pending");
    if (!isPending) return;

    const initTimer = setTimeout(() => {
      setShowIntro(true);
      document.body.style.overflow = "hidden";
    }, 0);

    // Timing tracking
    const startTime = Date.now();
    const startProgressDelay = 1400; // 1.4s
    const progressDuration = 3200; // 3.2s (ends at 4.6s)

    let animationFrameId: number;

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;

      if (elapsed < startProgressDelay) {
        setProgress(0);
        setStatusText("LOADING...");
      } else if (elapsed < startProgressDelay + progressDuration) {
        const percent = Math.min(
          100,
          Math.round(((elapsed - startProgressDelay) / progressDuration) * 100)
        );
        setProgress(percent);
        setStatusText(`${percent}%`);
      } else {
        setProgress(100);
        setStatusText("WELCOME");
      }

      if (elapsed < 5000) {
        animationFrameId = requestAnimationFrame(updateProgress);
      }
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    // Fade out overlay starts at 4.2 seconds.
    // The fade-out exit animation takes 0.8 seconds, bringing the total time to exactly 5.0 seconds.
    const fadeTimer = setTimeout(() => {
      handleIntroComplete();
    }, 4200);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(fadeTimer);
      clearTimeout(initTimer);
      // Clean up scroll lock when component unmounts
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={() => {
      // Safety check: ensure class is removed if animation exits early or unmounts
      document.documentElement.classList.remove("intro-pending");
      document.body.style.overflow = "";
    }}>
      {showIntro && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[99999] bg-[#fffef5] flex flex-col items-center justify-center p-6 select-none"
        >
          <div className="flex flex-col items-center max-w-sm w-full">
            {/* Logo Icon Container */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                // Floating animation loop
                y: [0, -4, 0]
              }}
              transition={{
                scale: { duration: 1.0, ease: "easeOut", delay: 0.2 },
                opacity: { duration: 1.0, ease: "easeOut", delay: 0.2 },
                y: {
                  duration: 2,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "mirror",
                  delay: 2.0 // Starts floating when the hold phase begins (at 2s)
                }
              }}
              className="relative w-24 h-24 md:w-[140px] md:h-[140px] mb-6"
            >
              <Image
                src="/images/logo-icon.png"
                alt="Mayilon Frames Logo"
                fill
                priority
                className="object-contain"
              />
            </motion.div>

            {/* Tagline Text */}
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
              className="text-[#1a2340] font-semibold text-center tracking-[0.12em] text-sm md:text-lg uppercase max-w-[280px] md:max-w-md"
            >
              Framing Memories, One Picture at a Time
            </motion.h2>

            {/* Progress Bar Container (Fades in at 1.4s) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.4 }}
              className="mt-8 flex flex-col items-center w-[160px] md:w-[220px]"
            >
              {/* Progress Track */}
              <div className="w-full h-[3px] bg-[#e5e5e5] rounded-full overflow-hidden">
                {/* Progress Fill */}
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-[#1a6abf] rounded-full transition-all duration-75 ease-out"
                />
              </div>

              {/* Status indicator */}
              <span className="mt-2 text-[11px] font-medium tracking-[0.2em] text-neutral-400 uppercase">
                {statusText}
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
