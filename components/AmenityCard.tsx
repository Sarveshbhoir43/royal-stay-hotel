"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Amenity } from "@/types";

export default function AmenityCard({ amenity, index = 0 }: { amenity: Amenity; index?: number }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[amenity.icon] ?? Icons.Star;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -6, borderColor: "rgba(212,175,55,0.5)" }}
      className="group rounded-2xl border border-primary/10 bg-white/60 p-6 backdrop-blur-sm transition-colors dark:border-white/10 dark:bg-white/5"
    >
      <Icon size={26} className="text-accent transition-transform duration-300 group-hover:scale-110" />
      <h4 className="mt-4 font-display text-lg font-medium">{amenity.title}</h4>
      <p className="mt-1.5 text-sm leading-relaxed text-primary/60 dark:text-white/60">{amenity.description}</p>
    </motion.div>
  );
}
