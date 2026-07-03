"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChefHat } from "lucide-react";
import { Dish } from "@/types";
import { formatCurrency } from "@/lib/utils";

export default function RestaurantCard({ dish, index = 0 }: { dish: Dish; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -6 }}
      className="luxury-card overflow-hidden"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-700 hover:scale-110"
        />
        {dish.chefSpecial && (
          <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-primary/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent">
            <ChefHat size={12} /> Chef&apos;s Special
          </span>
        )}
      </div>
      <div className="flex items-start justify-between gap-3 p-5">
        <div>
          <h4 className="font-display text-base font-medium">{dish.name}</h4>
          <p className="mt-1 text-xs leading-relaxed text-primary/60 dark:text-white/60">{dish.description}</p>
        </div>
        <span className="shrink-0 font-display text-sm font-semibold text-accent">{formatCurrency(dish.price)}</span>
      </div>
    </motion.div>
  );
}
