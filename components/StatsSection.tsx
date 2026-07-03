"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { stats } from "@/lib/data";

function Counter({ value, suffix }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-4xl font-semibold text-accent md:text-5xl">
      {display}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section
      className="relative bg-fixed bg-cover bg-center py-24 text-white"
      style={{
        backgroundImage:
          "linear-gradient(rgba(11,17,32,0.85), rgba(11,17,32,0.85)), url('https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1600&auto=format&fit=crop')",
      }}
    >
      <div className="container-xl grid grid-cols-2 gap-10 text-center md:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Counter value={stat.value} suffix={stat.suffix} />
            <p className="mt-2 text-xs uppercase tracking-widest2 text-white/60">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
