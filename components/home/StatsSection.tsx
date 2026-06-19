"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  {
    value: 100,
    suffix: "+",
    label: "Happy Customers",
    color: "from-brand-blue to-[#4da3ff]",
  },
  {
    value: 100,
    suffix: "+",
    label: "Frames Delivered",
    color: "from-brand-gold to-[#e6be00]",
  },
  {
    value: 1,
    suffix: "+",
    label: "Years in Business",
    color: "from-brand-blue to-brand-navy",
  },
  {
    value: 20,
    suffix: "+",
    label: "Frame Varieties",
    color: "from-[#25D366] to-[#1ebe5d]",
  },
];

function AnimatedCounter({
  target,
  suffix,
  inView,
}: {
  target: number;
  suffix: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16); // ~60fps

    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 md:py-20 bg-white" id="stats">
      <div className="container-wide" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6 md:p-8 rounded-2xl bg-brand-cream border border-brand-blue/5 hover:shadow-lg transition-shadow"
            >
              <div
                className={`text-3xl md:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}
              >
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  inView={isInView}
                />
              </div>
              <p className="text-brand-charcoal/60 text-sm font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
