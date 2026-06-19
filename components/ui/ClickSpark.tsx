"use client";

import { useCallback, useRef, ReactNode } from "react";

interface ClickSparkProps {
  children: ReactNode;
  color?: string;
  size?: number;
  count?: number;
}

export default function ClickSpark({
  children,
  color = "#d4a900",
  size = 6,
  count = 8,
}: ClickSparkProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const createSparks = useCallback(
    (e: React.MouseEvent) => {
      const container = containerRef.current;
      if (!container) return;

      for (let i = 0; i < count; i++) {
        const spark = document.createElement("div");
        const angle = (360 / count) * i + (Math.random() * 30 - 15);
        const distance = 25 + Math.random() * 35;
        const rad = (angle * Math.PI) / 180;
        const tx = Math.cos(rad) * distance;
        const ty = Math.sin(rad) * distance;
        const sparkSize = size * (0.5 + Math.random() * 0.8);

        spark.style.cssText = `
          position: fixed;
          left: ${e.clientX - sparkSize / 2}px;
          top: ${e.clientY - sparkSize / 2}px;
          width: ${sparkSize}px;
          height: ${sparkSize}px;
          border-radius: 50%;
          background: ${color};
          pointer-events: none;
          z-index: 9999;
          opacity: 1;
          transition: none;
        `;

        document.body.appendChild(spark);

        // Animate using requestAnimationFrame for smooth motion
        const startTime = performance.now();
        const duration = 400 + Math.random() * 200;

        function animate(currentTime: number) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);

          // Ease out cubic
          const ease = 1 - Math.pow(1 - progress, 3);

          spark.style.transform = `translate(${tx * ease}px, ${ty * ease}px) scale(${1 - progress})`;
          spark.style.opacity = `${1 - progress}`;

          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            spark.remove();
          }
        }

        requestAnimationFrame(animate);
      }
    },
    [color, count, size]
  );

  return (
    <div ref={containerRef} onClick={createSparks} className="contents">
      {children}
    </div>
  );
}
