"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, CalendarDays } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex h-screen min-h-[640px] w-full items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-primary" />

      <div className="container-xl relative z-10 flex flex-col items-center text-center text-white">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="eyebrow"
        >
          Est. 1978 · Mumbai
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="heading-xl mt-5 max-w-4xl"
        >
          Where Grandeur Meets Grace
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-6 max-w-xl text-base text-white/75 md:text-lg"
        >
          An address of quiet luxury, curated service, and unforgettable moments overlooking the Arabian Sea.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Link href="/booking" className="btn-primary">
            <CalendarDays size={16} /> Reserve Your Stay
          </Link>
          <Link href="/rooms" className="btn-outline">
            Explore Rooms
          </Link>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70"
      >
        <ChevronDown size={26} />
      </motion.div>
    </section>
  );
}
